'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { isReviewAdminAuthenticated } from '@/lib/reviews/admin-auth';
import { sendShipmentStatusEmail } from '@/lib/email/mailer';
import { cancelAutoJobs, scheduleAutoHold, scheduleAutoTransition } from '@/lib/shipments/auto-hold-scheduler';
import {
  addShipmentStatusEvent,
  createShipment,
  DuplicateTrackingIdError,
} from '@/lib/shipments/repository';
import {
  AUTO_HOLD_MAX_MINUTES,
  AUTO_HOLD_MIN_MINUTES,
  shipmentStatuses,
} from '@/lib/shipments/types';

export interface ShipmentActionState {
  status: 'idle' | 'success' | 'error';
  message: string;
  trackingId?: string;
}

function stringValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
}

const createShipmentSchema = z.object({
  trackingId: z.string().regex(/^AP[0-9]{5}$/, 'Refresh the page to get a new tracking ID.'),
  customerName: z
    .string()
    .trim()
    .min(2, 'Enter the customer name.')
    .max(80, 'Keep the customer name under 80 characters.'),
  customerEmail: z
    .string()
    .trim()
    .email('Enter a valid customer email address.')
    .max(254, 'Keep the email under 254 characters.'),
  destinationTown: z
    .string()
    .trim()
    .min(2, 'Enter the delivery town or city.')
    .max(80, 'Keep the destination under 80 characters.'),
  product: z
    .string()
    .trim()
    .min(2, 'Enter the product being shipped.')
    .max(80, 'Keep the product under 80 characters.'),
  carrier: z.string().trim().max(80, 'Keep the carrier under 80 characters.').optional(),
  initialNote: z.string().trim().max(500, 'Keep the note under 500 characters.').optional(),
  etaMinutes: z.coerce
    .number()
    .int('Enter the ETA in whole minutes.')
    .min(1, 'Enter an ETA of at least 1 minute.')
    .max(999, 'Keep the ETA under 999 minutes.'),
  autoTransitionEnabled: z
    .string()
    .optional()
    .transform((value) => value === 'on'),
  autoHoldAfterMinutes: z
    .string()
    .optional()
    .transform((value) => (value ? Number(value) : undefined))
    .refine(
      (value) =>
        value === undefined ||
        (Number.isInteger(value) && value >= AUTO_HOLD_MIN_MINUTES && value <= AUTO_HOLD_MAX_MINUTES),
      {
        message: `Choose an auto-hold delay between ${AUTO_HOLD_MIN_MINUTES} and ${AUTO_HOLD_MAX_MINUTES} minutes, or leave it unset.`,
      }
    ),
});

export async function createShipmentAction(
  _previousState: ShipmentActionState,
  formData: FormData
): Promise<ShipmentActionState> {
  if (!(await isReviewAdminAuthenticated())) {
    return { status: 'error', message: 'Your admin session expired. Sign in again.' };
  }

  const parsed = createShipmentSchema.safeParse({
    trackingId: stringValue(formData, 'trackingId'),
    customerName: stringValue(formData, 'customerName'),
    customerEmail: stringValue(formData, 'customerEmail'),
    destinationTown: stringValue(formData, 'destinationTown'),
    product: stringValue(formData, 'product'),
    carrier: stringValue(formData, 'carrier') || undefined,
    initialNote: stringValue(formData, 'initialNote') || undefined,
    etaMinutes: stringValue(formData, 'etaMinutes'),
    autoTransitionEnabled: stringValue(formData, 'autoTransitionEnabled') || undefined,
    autoHoldAfterMinutes: stringValue(formData, 'autoHoldAfterMinutes') || undefined,
  });

  if (!parsed.success) {
    return { status: 'error', message: parsed.error.issues[0]?.message || 'Check the shipment details.' };
  }

  try {
    const shipment = await createShipment(parsed.data);
    revalidatePath('/buy/reviews/admin/shipments');
    if (shipment.autoTransitionAt) {
      scheduleAutoTransition(shipment.trackingId, new Date(shipment.autoTransitionAt));
    }
    if (shipment.autoHoldAt) {
      scheduleAutoHold(shipment.trackingId, new Date(shipment.autoHoldAt));
    }
    await sendShipmentStatusEmail(shipment, 'created');
    return {
      status: 'success',
      message: 'Shipment created and the customer has been emailed.',
      trackingId: shipment.trackingId,
    };
  } catch (error) {
    if (error instanceof DuplicateTrackingIdError) {
      return { status: 'error', message: 'That tracking ID was just taken. Refresh the page to get a new one.' };
    }
    console.error('Shipment creation failed', error);
    return { status: 'error', message: 'The shipment could not be created. Try again.' };
  }
}

const statusUpdateSchema = z.object({
  trackingId: z.string().regex(/^AP[0-9]{5}$/),
  status: z.enum(shipmentStatuses),
  note: z
    .string()
    .trim()
    .min(2, 'Add a short note describing this update.')
    .max(500, 'Keep the note under 500 characters.'),
});

export async function addShipmentStatusUpdateAction(
  _previousState: ShipmentActionState,
  formData: FormData
): Promise<ShipmentActionState> {
  if (!(await isReviewAdminAuthenticated())) {
    return { status: 'error', message: 'Your admin session expired. Sign in again.' };
  }

  const parsed = statusUpdateSchema.safeParse({
    trackingId: stringValue(formData, 'trackingId'),
    status: stringValue(formData, 'status'),
    note: stringValue(formData, 'note'),
  });

  if (!parsed.success) {
    return { status: 'error', message: parsed.error.issues[0]?.message || 'Check the status update.' };
  }

  try {
    const updated = await addShipmentStatusEvent(parsed.data.trackingId, parsed.data.status, parsed.data.note);
    if (!updated) {
      return { status: 'error', message: 'That shipment no longer exists.' };
    }
    cancelAutoJobs(parsed.data.trackingId);
    revalidatePath('/buy/reviews/admin/shipments');
    revalidatePath(`/track/${parsed.data.trackingId}`);
    await sendShipmentStatusEmail(updated, 'status_update');
    return { status: 'success', message: 'Status update published and the customer has been emailed.' };
  } catch (error) {
    console.error('Shipment status update failed', error);
    return { status: 'error', message: 'The status update could not be saved. Try again.' };
  }
}
