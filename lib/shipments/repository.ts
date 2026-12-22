import { randomInt } from 'node:crypto';
import { MongoServerError } from 'mongodb';
import { getMongoDatabase } from '@/lib/mongodb';
import type {
  PublicShipment,
  ShipmentDocument,
  ShipmentStatus,
  ShipmentsPageData,
  StatusHistoryEntryDocument,
} from '@/lib/shipments/types';
import {
  AUTO_HOLD_ELIGIBLE_STATUSES,
  AUTO_HOLD_MAX_MINUTES,
  AUTO_HOLD_MESSAGE,
  AUTO_HOLD_MIN_MINUTES,
  AUTO_TRANSIT_MESSAGE,
  AUTO_TRANSIT_MINUTES,
  shipmentStatuses,
} from '@/lib/shipments/types';

const SHIPMENTS_COLLECTION = 'shipments';
const DUPLICATE_KEY_ERROR_CODE = 11000;

export const shipmentCollectionValidator = {
  $jsonSchema: {
    bsonType: 'object',
    required: [
      'trackingId',
      'customerName',
      'customerEmail',
      'destinationTown',
      'product',
      'etaMinutes',
      'currentStatus',
      'statusHistory',
      'createdAt',
      'updatedAt',
      'schemaVersion',
    ],
    properties: {
      trackingId: { bsonType: 'string', pattern: '^AP[0-9]{5}$' },
      customerName: { bsonType: 'string', minLength: 2, maxLength: 80 },
      customerEmail: {
        bsonType: 'string',
        pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
        maxLength: 254,
      },
      destinationTown: { bsonType: 'string', minLength: 2, maxLength: 80 },
      product: { bsonType: 'string', minLength: 2, maxLength: 80 },
      carrier: { bsonType: 'string', maxLength: 80 },
      etaMinutes: { bsonType: 'int', minimum: 1, maximum: 999 },
      autoTransitionAt: { bsonType: 'date' },
      autoTransitionTriggered: { bsonType: 'bool' },
      autoHoldAfterMinutes: {
        bsonType: 'int',
        minimum: AUTO_HOLD_MIN_MINUTES,
        maximum: AUTO_HOLD_MAX_MINUTES,
      },
      autoHoldAt: { bsonType: 'date' },
      autoHoldTriggered: { bsonType: 'bool' },
      currentStatus: { enum: [...shipmentStatuses] },
      statusHistory: {
        bsonType: 'array',
        items: {
          bsonType: 'object',
          required: ['status', 'note', 'occurredAt'],
          properties: {
            status: { enum: [...shipmentStatuses] },
            note: { bsonType: 'string', maxLength: 500 },
            occurredAt: { bsonType: 'date' },
          },
        },
      },
      createdAt: { bsonType: 'date' },
      updatedAt: { bsonType: 'date' },
      schemaVersion: { enum: [1] },
    },
  },
};

export async function setupShipmentsDatabase() {
  const database = await getMongoDatabase();
  const exists = await database
    .listCollections({ name: SHIPMENTS_COLLECTION }, { nameOnly: true })
    .hasNext();

  if (exists) {
    await database.command({
      collMod: SHIPMENTS_COLLECTION,
      validator: shipmentCollectionValidator,
      validationLevel: 'strict',
      validationAction: 'error',
    });
  } else {
    await database.createCollection(SHIPMENTS_COLLECTION, {
      validator: shipmentCollectionValidator,
      validationLevel: 'strict',
      validationAction: 'error',
    });
  }

  const shipments = database.collection<ShipmentDocument>(SHIPMENTS_COLLECTION);
  await Promise.all([
    shipments.createIndex({ trackingId: 1 }, { unique: true, name: 'unique_tracking_id' }),
    shipments.createIndex({ updatedAt: -1 }, { name: 'recently_updated' }),
    shipments.createIndex({ currentStatus: 1 }, { name: 'by_status' }),
    shipments.createIndex(
      { autoHoldTriggered: 1, currentStatus: 1 },
      { name: 'pending_auto_hold' }
    ),
    shipments.createIndex(
      { autoTransitionTriggered: 1, currentStatus: 1 },
      { name: 'pending_auto_transition' }
    ),
  ]);

  return shipments;
}

function toPublicShipment(shipment: ShipmentDocument): PublicShipment {
  return {
    trackingId: shipment.trackingId,
    customerName: shipment.customerName,
    customerEmail: shipment.customerEmail,
    destinationTown: shipment.destinationTown,
    product: shipment.product,
    carrier: shipment.carrier,
    etaMinutes: shipment.etaMinutes,
    autoTransitionAt: shipment.autoTransitionAt?.toISOString(),
    autoTransitionTriggered: shipment.autoTransitionTriggered,
    autoHoldAfterMinutes: shipment.autoHoldAfterMinutes,
    autoHoldAt: shipment.autoHoldAt?.toISOString(),
    autoHoldTriggered: shipment.autoHoldTriggered,
    currentStatus: shipment.currentStatus,
    statusHistory: shipment.statusHistory
      .slice()
      .sort((a, b) => b.occurredAt.getTime() - a.occurredAt.getTime())
      .map((entry) => ({
        status: entry.status,
        note: entry.note,
        occurredAt: entry.occurredAt.toISOString(),
      })),
    createdAt: shipment.createdAt.toISOString(),
    updatedAt: shipment.updatedAt.toISOString(),
  };
}

/** 7 characters total: "AP" + 5 zero-padded digits, e.g. AP04231. */
export function generateTrackingId() {
  return `AP${String(randomInt(0, 100_000)).padStart(5, '0')}`;
}

export class DuplicateTrackingIdError extends Error {
  constructor(trackingId: string) {
    super(`Tracking ID ${trackingId} is already in use.`);
    this.name = 'DuplicateTrackingIdError';
  }
}

export interface CreateShipmentInput {
  trackingId: string;
  customerName: string;
  customerEmail: string;
  destinationTown: string;
  product: string;
  carrier?: string;
  initialNote?: string;
  etaMinutes: number;
  autoTransitionEnabled?: boolean;
  autoHoldAfterMinutes?: number;
}

export async function createShipment(input: CreateShipmentInput) {
  const database = await getMongoDatabase();
  const now = new Date();
  const initialEntry: StatusHistoryEntryDocument = {
    status: 'created',
    note: input.initialNote?.trim() || 'Order received and confirmed.',
    occurredAt: now,
  };

  const transitionEnabled = input.autoTransitionEnabled === true;
  const holdBaseOffsetMinutes = transitionEnabled ? AUTO_TRANSIT_MINUTES : 0;

  const shipment: ShipmentDocument = {
    trackingId: input.trackingId,
    customerName: input.customerName,
    customerEmail: input.customerEmail,
    destinationTown: input.destinationTown,
    product: input.product,
    ...(input.carrier ? { carrier: input.carrier } : {}),
    etaMinutes: input.etaMinutes,
    ...(transitionEnabled
      ? {
          autoTransitionAt: new Date(now.getTime() + AUTO_TRANSIT_MINUTES * 60_000),
          autoTransitionTriggered: false,
        }
      : {}),
    ...(input.autoHoldAfterMinutes
      ? {
          autoHoldAfterMinutes: input.autoHoldAfterMinutes,
          autoHoldAt: new Date(now.getTime() + (holdBaseOffsetMinutes + input.autoHoldAfterMinutes) * 60_000),
          autoHoldTriggered: false,
        }
      : {}),
    currentStatus: 'created',
    statusHistory: [initialEntry],
    createdAt: now,
    updatedAt: now,
    schemaVersion: 1,
  };

  try {
    await database.collection<ShipmentDocument>(SHIPMENTS_COLLECTION).insertOne(shipment);
  } catch (error) {
    if (error instanceof MongoServerError && error.code === DUPLICATE_KEY_ERROR_CODE) {
      throw new DuplicateTrackingIdError(input.trackingId);
    }
    throw error;
  }

  return toPublicShipment(shipment);
}

export async function getShipmentByTrackingId(trackingId: string): Promise<PublicShipment | null> {
  const database = await getMongoDatabase();
  const shipment = await database
    .collection<ShipmentDocument>(SHIPMENTS_COLLECTION)
    .findOne({ trackingId }, { projection: { _id: 0 } });

  return shipment ? toPublicShipment(shipment) : null;
}

export async function addShipmentStatusEvent(
  trackingId: string,
  status: ShipmentStatus,
  note: string
): Promise<PublicShipment | null> {
  const database = await getMongoDatabase();
  const entry: StatusHistoryEntryDocument = {
    status,
    note,
    occurredAt: new Date(),
  };

  const result = await database
    .collection<ShipmentDocument>(SHIPMENTS_COLLECTION)
    .findOneAndUpdate(
      { trackingId },
      {
        $push: { statusHistory: entry },
        $set: { currentStatus: status, updatedAt: entry.occurredAt },
      },
      { returnDocument: 'after', projection: { _id: 0 } }
    );

  return result ? toPublicShipment(result) : null;
}

/**
 * Atomically moves a shipment from "Created" to "In Transit" after the
 * standard delay, but only if it hasn't already been moved on manually.
 * Returns null if the job should be treated as a no-op.
 */
export async function applyAutoTransition(trackingId: string): Promise<PublicShipment | null> {
  const database = await getMongoDatabase();
  const entry: StatusHistoryEntryDocument = {
    status: 'in_transit',
    note: AUTO_TRANSIT_MESSAGE,
    occurredAt: new Date(),
  };

  const result = await database
    .collection<ShipmentDocument>(SHIPMENTS_COLLECTION)
    .findOneAndUpdate(
      {
        trackingId,
        autoTransitionTriggered: false,
        currentStatus: 'created',
      },
      {
        $push: { statusHistory: entry },
        $set: {
          currentStatus: 'in_transit',
          updatedAt: entry.occurredAt,
          autoTransitionTriggered: true,
        },
      },
      { returnDocument: 'after', projection: { _id: 0 } }
    );

  return result ? toPublicShipment(result) : null;
}

export interface PendingAutoTransitionJob {
  trackingId: string;
  autoTransitionAt: Date;
}

/** Used at server startup to reschedule in-memory timers after a restart. */
export async function getPendingAutoTransitionJobs(): Promise<PendingAutoTransitionJob[]> {
  const database = await getMongoDatabase();
  const documents = await database
    .collection<ShipmentDocument>(SHIPMENTS_COLLECTION)
    .find(
      { autoTransitionTriggered: false, currentStatus: 'created' },
      { projection: { _id: 0, trackingId: 1, autoTransitionAt: 1 } }
    )
    .toArray();

  return documents
    .filter((doc): doc is typeof doc & { autoTransitionAt: Date } => doc.autoTransitionAt !== undefined)
    .map((doc) => ({ trackingId: doc.trackingId, autoTransitionAt: doc.autoTransitionAt }));
}

/**
 * Atomically places a shipment on hold with the standard auto-hold message,
 * but only if it's still in an eligible state and hasn't already fired.
 * Returns null if the job should be treated as a no-op (already resolved,
 * already on hold, or already triggered elsewhere).
 */
export async function applyAutoHold(trackingId: string): Promise<PublicShipment | null> {
  const database = await getMongoDatabase();
  const entry: StatusHistoryEntryDocument = {
    status: 'onhold',
    note: AUTO_HOLD_MESSAGE,
    occurredAt: new Date(),
  };

  const result = await database
    .collection<ShipmentDocument>(SHIPMENTS_COLLECTION)
    .findOneAndUpdate(
      {
        trackingId,
        autoHoldTriggered: false,
        currentStatus: { $in: AUTO_HOLD_ELIGIBLE_STATUSES },
      },
      {
        $push: { statusHistory: entry },
        $set: { currentStatus: 'onhold', updatedAt: entry.occurredAt, autoHoldTriggered: true },
      },
      { returnDocument: 'after', projection: { _id: 0 } }
    );

  return result ? toPublicShipment(result) : null;
}

export interface PendingAutoHoldJob {
  trackingId: string;
  autoHoldAt: Date;
}

/** Used at server startup to reschedule in-memory timers after a restart. */
export async function getPendingAutoHoldJobs(): Promise<PendingAutoHoldJob[]> {
  const database = await getMongoDatabase();
  const documents = await database
    .collection<ShipmentDocument>(SHIPMENTS_COLLECTION)
    .find(
      { autoHoldTriggered: false, currentStatus: { $in: AUTO_HOLD_ELIGIBLE_STATUSES } },
      { projection: { _id: 0, trackingId: 1, autoHoldAt: 1 } }
    )
    .toArray();

  return documents
    .filter((doc): doc is typeof doc & { autoHoldAt: Date } => doc.autoHoldAt !== undefined)
    .map((doc) => ({ trackingId: doc.trackingId, autoHoldAt: doc.autoHoldAt }));
}

export async function getShipmentsPage(
  requestedPage: number,
  pageSize = 15
): Promise<ShipmentsPageData> {
  const database = await getMongoDatabase();
  const shipments = database.collection<ShipmentDocument>(SHIPMENTS_COLLECTION);

  const total = await shipments.countDocuments({});
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);

  const documents = await shipments
    .find({}, { projection: { _id: 0 } })
    .sort({ updatedAt: -1 })
    .skip((currentPage - 1) * pageSize)
    .limit(pageSize)
    .toArray();

  return {
    shipments: documents.map(toPublicShipment),
    currentPage,
    totalPages,
    total,
  };
}
