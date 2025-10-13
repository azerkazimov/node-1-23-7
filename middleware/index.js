const express = require("express");
const morgan = require("morgan");
const qs = require("qs")
const app = express();

const PORT = 3012;



// app.use(logger);
// app.use(morgan('combined'))
// app.use(morgan('common'))
// app.use(morgan('short'))

app.use(morgan("tiny")); // get, post, put, patch, delete
// const logger = (req, res, next) => {
//   console.log(req.method, req.path);
//   next();
// };

// ==== короткая версия ==== // conver JSON to JS object in POST, PUT, PATCH methods
app.use(express.json()) 

// ==== короткая версия ==== // conver Form Data to JS object in POST, PUT, PATCH methods
app.use(express.urlencoded({extended: true})) 

// Папсинг JSON от клиента без middleware
// app.use((req, res, next) => {
//   let data = "";
//   req.on("data", (chunk) => (data += chunk.toString()));
//   req.on("end", () => {
//     const parsedData = JSON.parse(data)
//     req.body = parsedData
//     next();
//   });
// });

// Папсинг Form Dara от клиента без middleware если content-type x-www-form-urlencoded
// app.use((req, res, next)=>{
//   if(req.headers["content-type"] === "application/x-www-form-urlencoded"){
//     let data = "";
//     req.on("data", (chunk) => (data += chunk.toString()));
//     req.on("end", () => {
//       const parsedData = qs.parse(data)
//       req.body = parsedData
//       next();
//     });
//   } else {
//     next()
//   }
// })


app.use((req, res) => {
  console.log(req.body)
  return res.send("This is express server")
})

app.listen(PORT, () => {
  console.log(`Server is listening on port: ${PORT}`);
});
