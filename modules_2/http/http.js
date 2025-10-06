const http = require("http");
const { getComments, postComments, getText, getHTML, notFound } = require("./handlers");

const PORT = 5005;

// const server = http.createServer((req, res)=>{
//     // console.log(res);
//     res.statusCode = 200
//     res.setHeader('Content-Type', 'text/plain')
//     res.setHeader('Content-Type', 'text/html')
//     // res.end('<h1>Server is run</h1>')
//     res.end('<h1>Server is run</h1>')

// })

// server.listen(PORT, ()=>{
//     console.log(`Server is running on port ${PORT}`);
// })



const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/html") {
    getHTML(req, res);
  }
  if (req.method === "GET" && req.url === "/text") {
    getText(req, res);
  }
  if (req.method === "GET" && req.url === "/comments") {
    getComments(req, res);
  }
  if(req.method === "POST" && req.url === "/comments"){
    postComments(req, res)
  }

  notFound(req, res);
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
