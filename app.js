const express = require('express');
const app = express();
const port = 3000;

// in-memory list of tasks, temporarily stored
const tasks = [
    {
        id: 1,
        title: 'Complete FlyRank internship assignments',
        done: true
    },

    {
        id: 2,
        title: 'Learn and revise backend development concepts',
        done: false
    },

    {
        id: 3,
        title: 'Keep my LinkedIn profile up to date',
        done: false
    }
]

// to handle post requests
app.use(express.json());
app.use(express.urlencoded());

/*
app.get('/', (req, res) => {
    res.send('Hello World!');
})
*/

app.get('/', (req, res) => {
    const api_descr = {
        "name": "Task API",
        "version": "1.0",
        "endpoints": "/tasks"
    }

    res.json(api_descr);
})

app.get('/health', (req, res) => {
    const status = {
        "status": "ok"
    }

    res.json(status);
})

app.get('/tasks', (req, res) => {
    res.json(tasks);
})

app.get('/tasks/:id', (req, res) => {
    
    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);

    if (task) {
        res.json(task);
    }
    else {
        res.status(404).json({
            error: "Task 99 not found"
        });
    }
})

app.post('/tasks', (req, res) => {
    const title = req.body.title;

    if (!title) {
        res.status(400).json({
            error: 'Title is required.'
        })
    }

    const newtask = {
        id: tasks.length + 1,
        title: title,
        done: false
    }

    tasks.push(newtask);
    res.status(201).json(newtask);
})

app.listen(port, () => {
    console.log(`Server Listening on http://127.0.0.1:${port}`)
})