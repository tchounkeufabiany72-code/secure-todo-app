import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const [editingTodo, setEditingTodo] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await api.get('/todos');
      setTodos(res.data);
    } catch (err) {
      setError('Erreur lors du chargement des tâches');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError('Le titre est obligatoire');
    setError('');
    try {
      if (editingTodo) {
        const res = await api.put(`/todos/${editingTodo._id}`, form);
        setTodos(todos.map(t => t._id === editingTodo._id ? res.data : t));
        setEditingTodo(null);
      } else {
        const res = await api.post('/todos', form);
        setTodos([res.data, ...todos]);
      }
      setForm({ title: '', description: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    }
  };

  const toggleStatus = async (todo) => {
    const newStatus = todo.status === 'en cours' ? 'completee' : 'en cours';
    try {
      const res = await api.put(`/todos/${todo._id}`, { status: newStatus });
      setTodos(todos.map(t => t._id === todo._id ? res.data : t));
    } catch (err) { setError('Erreur mise à jour'); }
  };

  const deleteTodo = async (id) => {
    if (!window.confirm('Supprimer cette tâche ?')) return;
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter(t => t._id !== id));
    } catch (err) { setError('Erreur suppression'); }
  };

  const startEdit = (todo) => {
    setEditingTodo(todo);
    setForm({ title: todo.title, description: todo.description });
    window.scrollTo(0, 0);
  };

  const cancelEdit = () => {
    setEditingTodo(null);
    setForm({ title: '', description: '' });
  };

  const handleLogout = () => { logout(); navigate('/login'); };

  const enCours = todos.filter(t => t.status === 'en cours');
  const completees = todos.filter(t => t.status === 'completee');

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>Mes Tâches</h1>
          <span className="welcome">Bonjour, {user?.name} !</span>
        </div>
        <button onClick={handleLogout} className="btn-logout">Déconnexion</button>
      </header>

      <div className="dashboard-body">
        <div className="form-section">
          <h2>{editingTodo ? 'Modifier la tâche' : 'Nouvelle tâche'}</h2>
          {error && <div className="error-box">{error}</div>}
          <form onSubmit={handleSubmit}>
            <input
              type="text" placeholder="Titre de la tâche *"
              value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
              className="input-field"
            />
            <textarea
              placeholder="Description (optionnel)"
              value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              className="input-field textarea"
            />
            <div className="form-btns">
              <button type="submit" className="btn-add">
                {editingTodo ? 'Enregistrer' : '+ Ajouter'}
              </button>
              {editingTodo && <button type="button" onClick={cancelEdit} className="btn-cancel">Annuler</button>}
            </div>
          </form>
        </div>

        <div className="stats">
          <div className="stat-card"><span className="stat-num">{todos.length}</span><span>Total</span></div>
          <div className="stat-card in-progress"><span className="stat-num">{enCours.length}</span><span>En cours</span></div>
          <div className="stat-card done"><span className="stat-num">{completees.length}</span><span>Complétées</span></div>
        </div>

        {loading ? (
          <p className="loading">Chargement...</p>
        ) : todos.length === 0 ? (
          <p className="empty">Aucune tâche pour le moment. Créez-en une !</p>
        ) : (
          <div className="todos-list">
            {todos.map(todo => (
              <div key={todo._id} className={`todo-card ${todo.status === 'completee' ? 'done' : ''}`}>
                <div className="todo-info">
                  <h3 className="todo-title">{todo.title}</h3>
                  {todo.description && <p className="todo-desc">{todo.description}</p>}
                  <span className={`badge ${todo.status === 'completee' ? 'badge-done' : 'badge-progress'}`}>
                    {todo.status === 'completee' ? '✅ Complétée' : '🔄 En cours'}
                  </span>
                </div>
                <div className="todo-actions">
                  <button onClick={() => toggleStatus(todo)} className="btn-toggle" title="Changer le statut">
                    {todo.status === 'en cours' ? '✓' : '↩'}
                  </button>
                  <button onClick={() => startEdit(todo)} className="btn-edit" title="Modifier">✏️</button>
                  <button onClick={() => deleteTodo(todo._id)} className="btn-delete" title="Supprimer">🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
