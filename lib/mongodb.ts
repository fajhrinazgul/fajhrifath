// import { MongoClient } from 'mongodb';

import { Db, MongoClient } from "mongodb";

// const client = new MongoClient(`${process.env.MONGODB_URI}`);

// export async function connectToMongoDB() {
//   try {
//     await client.connect();
//     console.log("You successfully connected to MongoDB!");
//     return client;
//   } catch (err) {
//     console.dir(err);
//   }
// }

// // Call this only when your application terminates
// export async function disconnectFromMongoDB() {
//   await client.close();
// }

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB;

if (!uri) {
    throw new Error("MONGODB_URI belum diatur di .env.local")
}

declare global {
    var _mongoClientPromise:
    | Promise<MongoClient>
    | undefined;
}

const clientPromise =
    global._mongoClientPromise ??
    new MongoClient(uri).connect();


if (process.env.NODE_ENV !== "production") {
    global._mongoClientPromise = clientPromise;
}

export async function getDatabase(): Promise<Db> {
    const client = await clientPromise;
    return client.db(dbName);
}