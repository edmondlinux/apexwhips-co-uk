export const shipmentStatuses = [
  'created',
  'in_transit',
  'onhold',
  'delivered',
  'cancelled',
] as const;

export type ShipmentStatus = (typeof shipmentStatuses)[number];

export const shipmentStatusLabels: Record<ShipmentStatus, string> = {
  created: 'Created',
  in_transit: 'In Transit',
  onhold: 'On Hold',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

/** Standard, non-configurable delay before a new shipment auto-moves to "In Transit". */
export const AUTO_TRANSIT_MINUTES = 1;
export const AUTO_TRANSIT_MESSAGE = 'Your order is now in transit and on its way to you.';

export const AUTO_HOLD_MESSAGE =
  'Your shipment has been placed on hold by our team, contact the driver or live chat on the website for assistance.';

export const AUTO_HOLD_MIN_MINUTES = 2;
export const AUTO_HOLD_MAX_MINUTES = 20;

/** Statuses from which the auto-hold job is still allowed to fire. */
export const AUTO_HOLD_ELIGIBLE_STATUSES: ShipmentStatus[] = ['created', 'in_transit'];

export interface StatusHistoryEntryDocument {
  status: ShipmentStatus;
  note: string;
  occurredAt: Date;
}

export interface PublicStatusHistoryEntry {
  status: ShipmentStatus;
  note: string;
  occurredAt: string;
}

export interface ShipmentDocument {
  trackingId: string;
  customerName: string;
  customerEmail: string;
  destinationTown: string;
  product: string;
  carrier?: string;
  etaMinutes: number;
  autoTransitionAt?: Date;
  autoTransitionTriggered?: boolean;
  autoHoldAfterMinutes?: number;
  autoHoldAt?: Date;
  autoHoldTriggered?: boolean;
  currentStatus: ShipmentStatus;
  statusHistory: StatusHistoryEntryDocument[];
  createdAt: Date;
  updatedAt: Date;
  schemaVersion: 1;
}

export interface PublicShipment {
  trackingId: string;
  customerName: string;
  customerEmail: string;
  destinationTown: string;
  product: string;
  carrier?: string;
  etaMinutes: number;
  autoTransitionAt?: string;
  autoTransitionTriggered?: boolean;
  autoHoldAfterMinutes?: number;
  autoHoldAt?: string;
  autoHoldTriggered?: boolean;
  currentStatus: ShipmentStatus;
  statusHistory: PublicStatusHistoryEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface ShipmentsPageData {
  shipments: PublicShipment[];
  currentPage: number;
  totalPages: number;
  total: number;
}
