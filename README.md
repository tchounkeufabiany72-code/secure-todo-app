# Secure ToDo-List - Application Full-Stack MERN

## Structure du projet
```
secure-todo-app/
├── backend/          ← API REST (Node.js + Express + MongoDB)
└── frontend/         ← Interface (React.js)
```

## Prérequis
- Node.js v18+ installé
- Compte MongoDB Atlas (gratuit)
- Compte GitHub

## Installation locale

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# Modifier .env avec vos vraies valeurs
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
# Modifier REACT_APP_API_URL si besoin
npm start
```

## Variables d'environnement

### backend/.env
```
PORT=5000
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/secure-todo
JWT_SECRET=votre_secret_tres_long_et_securise
NODE_ENV=development
```

### frontend/.env
```
REACT_APP_API_URL=http://localhost:5000/api
```

## API Endpoints

| Méthode | Route | Description | Auth |
|---------|-------|-------------|------|
| POST | /api/auth/register | Inscription | Non |
| POST | /api/auth/login | Connexion | Non |
| GET | /api/todos | Lister les tâches | Oui |
| POST | /api/todos | Créer une tâche | Oui |
| PUT | /api/todos/:id | Modifier une tâche | Oui |
| DELETE | /api/todos/:id | Supprimer une tâche | Oui |
