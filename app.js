const express = require('express');
const app = express();
const port = 3000;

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

    res.send(res.json(api_descr));
})

app.listen(port, () => {
    console.log(`Server Listening on http://127.0.0.1:${port}`)
})