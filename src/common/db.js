import { MongoClient } from 'mongodb';

const uri =
  'mongodb://benjamincud_db_user:FvsaqeUi7i9Z1BT3@ac-rkqb3tt-shard-00-00.x15wpzw.mongodb.net:27017,ac-rkqb3tt-shard-00-01.x15wpzw.mongodb.net:27017,ac-rkqb3tt-shard-00-02.x15wpzw.mongodb.net:27017/?ssl=true&replicaSet=atlas-7x2oe7-shard-0&authSource=admin';

const dbName = 'cine-db';
const client = new MongoClient(uri);

export async function connectDB() {
  await client.connect();
  return client.db(dbName);
}

export { client, dbName };