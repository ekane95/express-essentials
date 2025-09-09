import express from 'express';

import { readFile } from 'fs/promises';
const data = JSON.parse(await readFile(new URL('./data/mock.json', import.meta.url)));

const app = express();
const PORT = 5000;

//Using the public folder at the root (/) of the project
app.use(express.static('public'));

//Using the images folder at the route /images
app.use('/images', express.static('images'));

// Using express.json and express.urlencoded
// app.use(express.json());
app.use(express.urlencoded({ extended: true }));


//Middleware
app.use((req, res, next) => {
    console.log('This is a middleware function')
    next();
})


//GET with Routing Parameters
app.get('/', (req, res) => {
    res.send('This is a GET req at /')
})


// Route chaining
app.route('/class')
.get((req, res) => {
    // res.send('This is a GET req at /class')
    throw new Error()
})
.post((req, res) => {
    res.send('This is a POST req at /class')
})
.put((req, res) => {
    res.send('This is a PUT req at /class')
})
.delete((req, res) => {
    res.send('This is a DELETE req at /class')
})


//GET with next()
app.get('/next', (req, res, next) => {
    console.log('This is the next() function')
    next();
}, (req, res) => {
    console.log('This is the second next() function')
    res.send('This is the second next() function')
})


//GET with Routing Parameters
app.get('/class/:id', (req, res) => {
    const studentId = Number(req.params.id);

    const student = data.filter((student) => student.id === studentId);
    res.send(student)
})


app.get("/redirect", (req, res) => {
    res.redirect("http://www.linkedin.com")
})

//POST
app.post('/create', (req, res) => {
    console.log(req.body)
    res.send(req.body)
})

//PUT
app.put('/edit', (req, res) => {
    res.send('This is a PUT req at /edit')
})

//DELETE
app.delete('/delete', (req, res) => {
    res.send('This is a DELETE req at /delete')
})

app.use((err,req, res, next) => {
    console.log(err.stack)
    res.status(500).send('Something broke!')
})

// Start the server with proper shutdown handling
app.listen(PORT, () => {
    console.log(`\n=== Server is running on port ${PORT} ===`);
    console.log(`=== Press Ctrl+C to stop the server ===\n`);
    console.log(`Visit: http://localhost:${PORT}`);
});
