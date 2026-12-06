import mongoose from "mongoose";
import model from "./model";

const STATES = ["disconnected", "connected", "connecting", "disconnecting"];

export default function Lab6(app) {
  // Connection status (never sends the connection string itself)
  const connectionStatus = (req, res) => {
    const readyState = mongoose.connection.readyState;
    res.json({
      connected: readyState === 1,
      state: STATES[readyState] ?? "unknown",
      database: mongoose.connection.name,
      host: mongoose.connection.host,
    });
  };

  // Todos CRUD with Mongoose
  const findTodos = async (req, res) => {
    const { completed } = req.query;
    const filter = completed === undefined ? {} : { completed: completed === "true" };
    res.json(await model.find(filter));
  };
  const findTodoById = async (req, res) => {
    try {
      const todo = await model.findById(req.params.id);
      if (!todo) {
        res.status(404).json({ message: `Todo ${req.params.id} not found` });
        return;
      }
      res.json(todo);
    } catch {
      res.status(404).json({ message: `Todo ${req.params.id} not found` });
    }
  };
  const createTodo = async (req, res) => {
    res.json(await model.create(req.body));
  };
  const updateTodo = async (req, res) => {
    const { _id, ...updates } = req.body;
    const todo = await model.findByIdAndUpdate(req.params.id, { $set: updates }, { new: true });
    if (!todo) {
      res.status(404).json({ message: `Unable to update Todo ${req.params.id}` });
      return;
    }
    res.json(todo);
  };
  const deleteTodo = async (req, res) => {
    const status = await model.deleteOne({ _id: req.params.id });
    if (status.deletedCount === 0) {
      res.status(404).json({ message: `Unable to delete Todo ${req.params.id}` });
      return;
    }
    res.json(status);
  };

  app.get("/lab6/connection", connectionStatus);
  app.get("/lab6/todos", findTodos);
  app.post("/lab6/todos", createTodo);
  app.get("/lab6/todos/:id", findTodoById);
  app.put("/lab6/todos/:id", updateTodo);
  app.delete("/lab6/todos/:id", deleteTodo);
}
