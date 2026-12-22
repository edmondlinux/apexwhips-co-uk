import 'server-only';
import { sendShipmentStatusEmail } from '@/lib/email/mailer';
import {
  applyAutoHold,
  applyAutoTransition,
  getPendingAutoHoldJobs,
  getPendingAutoTransitionJobs,
} from '@/lib/shipments/repository';

declare global {
  // eslint-disable-next-line no-var
  var apexWhipsAutoTransitionTimers: Map<string, NodeJS.Timeout> | undefined;
  // eslint-disable-next-line no-var
  var apexWhipsAutoHoldTimers: Map<string, NodeJS.Timeout> | undefined;
  // eslint-disable-next-line no-var
  var apexWhipsShipmentJobRecoveryDone: boolean | undefined;
}

function getTransitionTimerMap() {
  if (!global.apexWhipsAutoTransitionTimers) {
    global.apexWhipsAutoTransitionTimers = new Map();
  }
  return global.apexWhipsAutoTransitionTimers;
}

function getHoldTimerMap() {
  if (!global.apexWhipsAutoHoldTimers) {
    global.apexWhipsAutoHoldTimers = new Map();
  }
  return global.apexWhipsAutoHoldTimers;
}

async function runAutoTransition(trackingId: string) {
  getTransitionTimerMap().delete(trackingId);

  try {
    const updated = await applyAutoTransition(trackingId);
    if (!updated) return;
    await sendShipmentStatusEmail(updated, 'status_update');
  } catch (error) {
    console.error(`Auto-transition job failed for ${trackingId}`, error);
  }
}

async function runAutoHold(trackingId: string) {
  getHoldTimerMap().delete(trackingId);

  try {
    const updated = await applyAutoHold(trackingId);
    if (!updated) return;
    await sendShipmentStatusEmail(updated, 'status_update');
  } catch (error) {
    console.error(`Auto-hold job failed for ${trackingId}`, error);
  }
}

/** Schedules the standard "Created" -> "In Transit" transition. */
export function scheduleAutoTransition(trackingId: string, autoTransitionAt: Date) {
  const timers = getTransitionTimerMap();
  const existing = timers.get(trackingId);
  if (existing) clearTimeout(existing);

  const delayMs = Math.max(autoTransitionAt.getTime() - Date.now(), 0);
  const timer = setTimeout(() => {
    void runAutoTransition(trackingId);
  }, delayMs);
  timers.set(trackingId, timer);
}

/** Schedules (or reschedules) the in-memory timer that places a shipment on hold once its auto-hold time arrives. */
export function scheduleAutoHold(trackingId: string, autoHoldAt: Date) {
  const timers = getHoldTimerMap();
  const existing = timers.get(trackingId);
  if (existing) clearTimeout(existing);

  const delayMs = Math.max(autoHoldAt.getTime() - Date.now(), 0);
  const timer = setTimeout(() => {
    void runAutoHold(trackingId);
  }, delayMs);
  timers.set(trackingId, timer);
}

/** Cancels both pending automation timers for a shipment, e.g. after a manual status update supersedes them. */
export function cancelAutoJobs(trackingId: string) {
  const transitionTimers = getTransitionTimerMap();
  const existingTransition = transitionTimers.get(trackingId);
  if (existingTransition) {
    clearTimeout(existingTransition);
    transitionTimers.delete(trackingId);
  }

  const holdTimers = getHoldTimerMap();
  const existingHold = holdTimers.get(trackingId);
  if (existingHold) {
    clearTimeout(existingHold);
    holdTimers.delete(trackingId);
  }
}

/** Reschedules any pending automation jobs after a server restart. Runs at most once per process. */
export async function initializeShipmentJobRecovery() {
  if (global.apexWhipsShipmentJobRecoveryDone) return;
  global.apexWhipsShipmentJobRecoveryDone = true;

  try {
    const [transitionJobs, holdJobs] = await Promise.all([
      getPendingAutoTransitionJobs(),
      getPendingAutoHoldJobs(),
    ]);

    for (const job of transitionJobs) {
      scheduleAutoTransition(job.trackingId, job.autoTransitionAt);
    }
    for (const job of holdJobs) {
      scheduleAutoHold(job.trackingId, job.autoHoldAt);
    }

    if (transitionJobs.length || holdJobs.length) {
      console.log(
        `Rescheduled ${transitionJobs.length} pending auto-transition job(s) and ${holdJobs.length} pending auto-hold job(s).`
      );
    }
  } catch (error) {
    console.error('Failed to recover pending shipment automation jobs', error);
  }
}
