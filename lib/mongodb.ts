import 'dotenv/config';
import { MongoClient, type MongoClientOptions } from 'mongodb';

declare global {
  // eslint-disable-next-line no-var
  var apexWhipsMongoClientPromise: Promise<MongoClient> | undefined;
}

function createClientPromise() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI is not set');
  }

  const uriContainsCredentials = /^mongodb(?:\+srv)?:\/\/[^/@]+@/i.test(uri);
  const options: MongoClientOptions = {
    serverSelectionTimeoutMS: 10_000,
    maxPoolSize: 10,
  };

  if (!uriContainsCredentials && process.env.MONGODB_USERNAME && process.env.MONGODB_PASSWORD) {
    options.auth = {
      username: process.env.MONGODB_USERNAME,
      password: process.env.MONGODB_PASSWORD,
    };
  }

  return new MongoClient(uri, options).connect();
}

export function getMongoClientPromise() {
  if (!global.apexWhipsMongoClientPromise) {
    global.apexWhipsMongoClientPromise = createClientPromise();
  }

  return global.apexWhipsMongoClientPromise;
}

export async function getMongoDatabase() {
  const databaseName = process.env.MONGODB_DATABASE || 'apexwhips';

  if (!/^[A-Za-z0-9_-]+$/.test(databaseName)) {
    throw new Error('MONGODB_DATABASE contains unsupported characters');
  }

  const client = await getMongoClientPromise();
  return client.db(databaseName);
}

export async function closeMongoConnection() {
  const promise = global.apexWhipsMongoClientPromise;
  global.apexWhipsMongoClientPromise = undefined;
  const client = await promise?.catch(() => null);
  await client?.close();
}
