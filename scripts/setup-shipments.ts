import { closeMongoConnection } from '@/lib/mongodb';
import { setupShipmentsDatabase } from '@/lib/shipments/repository';

async function setupShipments() {
  const collection = await setupShipmentsDatabase();
  const total = await collection.countDocuments();
  console.log(`Shipments collection ready: ${total} existing shipment(s).`);
}

setupShipments()
  .catch((error) => {
    console.error('Shipments setup failed:', error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeMongoConnection();
  });
