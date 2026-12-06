// Loads the Kambaz JSON files into MongoDB (same result as importing them in Compass).
// Local:  npm run seed
// Atlas:  DATABASE_CONNECTION_STRING='mongodb+srv://USER:PASS@host/kambaz?retryWrites=true&w=majority' npm run seed
// WARNING: replaces the contents of each collection it seeds.
import "dotenv/config";
import mongoose from "mongoose";
import db from "./Kambaz/Database";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";
await mongoose.connect(CONNECTION_STRING);

const admin = {
  _id: "999",
  username: "nick_fury",
  password: "fury123",
  firstName: "Nick",
  lastName: "Fury",
  email: "nick@shield.gov",
  dob: "1951-12-21",
  role: "ADMIN",
  loginId: "001234569S",
  section: "S101",
  lastActivity: "2020-12-04",
  totalActivity: "15:00:00",
};
const users: any[] = db.users.some((u: any) => u.username === "nick_fury")
  ? db.users
  : [...db.users, admin];

const collections: Record<string, any[]> = {
  users,
  courses: db.courses,
  modules: db.modules,
  assignments: db.assignments,
  enrollments: db.enrollments,
  todos: [
    { title: "Learn Mongoose", completed: false },
    { title: "Import the Kambaz JSON", completed: true },
  ],
};

for (const [name, docs] of Object.entries(collections)) {
  const collection = mongoose.connection.db.collection(name);
  await collection.deleteMany({});
  if (docs.length) await collection.insertMany(docs);
  console.log(`${name}: ${docs.length} documents`);
}
console.log(`Seeded database "${mongoose.connection.name}"`);
await mongoose.disconnect();
