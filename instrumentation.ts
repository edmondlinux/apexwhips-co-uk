export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { initializeShipmentJobRecovery } = await import('@/lib/shipments/auto-hold-scheduler');
    await initializeShipmentJobRecovery();
  }
}
