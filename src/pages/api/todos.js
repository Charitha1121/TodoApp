import clientPromise from "../../lib/mongodb";
import { ObjectId } from "mongodb"; 
export default async function handler(req, res) {
  const client = await clientPromise;
  const db = client.db("todo"); // your DB name
  const todos = db.collection("todos");

  if (req.method === "GET") {
    const allTodos = await todos.find({}).toArray();
    res.status(200).json(allTodos);
  } else if (req.method === "POST") {
    const { text } = req.body;
    const result = await todos.insertOne({ text, completed: false });
    res.status(201).json({
    _id: result.insertedId,
    text,
    completed: false,
  });
  } else if (req.method === "PUT") {
    const { id, completed } = req.body;
    const result = await todos.updateOne(
      { _id: new ObjectId(id) },
      { $set: { completed } }
    );
    res.status(200).json(result);
  } else if (req.method === "DELETE") {
    const { id } = req.body;
    const result = await todos.deleteOne({ _id: new ObjectId(id) });
    res.status(200).json(result);
  } else {
    res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
