const express = require('express');
require("dotenv").config();

const port = process.env.PORT;
const app = express();

app.use(express.json());
let posts = [];
let id = 1;

app.get('/', (request, response) => {
    response.json({
        "접속": "안녕하세요",
    });
})

app.get('/posts', (request, response) => {
    response.json(posts);
});

app.get('/posts/:id', (request, response) => {
    const post = posts.find(post => post.id == request.params.id);

    response.json(post);
});

app.post('/posts', (request, response) => {
    const { title, user, content } = request.body;

    const newPost = {
        id: id++,
        title,
        user,
        content
    };

    posts.push(newPost);

    response.json(newPost);
});

app.put('/posts/:id', (request, response) => {
    const post = posts.find(post => post.id = request.params.id);

    post.title = request.body.title;
    post.user = request.body.user;
    post.content = request.body.content;

    request.json(post);
});

app.delete('/posts/:id', (request, response) => {
    posts = posts.filter(p => p.id != request.params.id);
    response.json({ message: '삭제' });
});

app.listen(port, ()=>{
    console.log('http://localhost:'+port);
})