import express from 'express';
const app = express();
app.get('/', (req, res) => res.send('Home'));
app.get('/api/tasks', (req, res) => res.json([{ id: 1, title: 'Learn Express'
}]));
app.listen(3000);
