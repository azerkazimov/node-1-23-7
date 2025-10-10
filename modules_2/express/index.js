const http = require("http");
const express = require('express')

const app = express()

const PORT = 3212


app.get('/', (req,res)=>{
    res.send('<h1>hello from express for get</h1>')
})
app.get('/test', (req,res)=>{
    res.send('<h1>hello from test page</h1>')
})
app.post('/test', (req,res)=>{
    res.send('<h1>hello from test page</h1>')
})
app.delete('/test', (req,res)=>{
    res.send('<h1>hello from test page</h1>')
})


app.get('/test', (req,res)=>{
    res.send('<h1>hello from test page</h1>')
})
app.post('/', (req,res)=>{
    res.send('<h1>hello from express for post</h1>')
})

app.listen(PORT, () => {
  console.log("Server is running on port 3212");
});

// const server = http.createServer((req, res) => {
//   if ((req.url = "/" || req.method === 'GET')) {
//     res.end("This is http create server method GET");
//   }
//   if ((req.url = "/" || req.method === 'POST')) {
//     res.end("This is http create server method POST");
//   }
// });

// const server = http.createServer(app)

// server.listen(PORT, () => {
//   console.log("Server is running on port 3212");
// });
