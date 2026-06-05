const Todo = require('../models/Todo');

// GET - Récupérer toutes les tâches de l'utilisateur connecté
const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// POST - Créer une tâche
const createTodo = async (req, res) => {
  const { title, description } = req.body;
  try {
    if (!title) return res.status(400).json({ message: 'Le titre est obligatoire' });
    const todo = await Todo.create({ user: req.userId, title, description });
    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// PUT - Modifier une tâche
const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.userId });
    if (!todo) return res.status(404).json({ message: 'Tâche non trouvée' });

    const { title, description, status } = req.body;
    if (title) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (status) todo.status = status;

    await todo.save();
    res.json(todo);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// DELETE - Supprimer une tâche
const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!todo) return res.status(404).json({ message: 'Tâche non trouvée' });
    res.json({ message: 'Tâche supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

module.exports = { getTodos, createTodo, updateTodo, deleteTodo };
