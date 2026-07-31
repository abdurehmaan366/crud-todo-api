const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./openapi.json');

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
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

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

    const nextId = tasks.length > 0 ? Math.max(...tasks.map(task => task.id)) + 1 : 1;

    const newtask = {
        id: nextId,
        title: title,
        done: false
    }

    tasks.push(newtask);
    res.status(201).json(newtask);
})

app.put('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            error: "Task not found"
        })
    }

    const title = req.body.title;
    const done = req.body.done;

    if (!title && done === undefined) {
        return res.status(400).json({
            error: 'Request Body cannot be empty.'
        })
    }

    if (title) task.title = title;
    if (done !== undefined) task.done = done;

    res.json(task); // displays updated task
})

app.delete('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);
    const idx = tasks.indexOf(task);

    if (!task) {
        return res.status(404).json({
            error: "Task not found"
        })
    }

    tasks.splice(idx, 1); // deletes task

    res.sendStatus(204); // displays empty body of deleted task
})

app.listen(port, () => {
    console.log(`Server Listening on http://127.0.0.1:${port}`)
})