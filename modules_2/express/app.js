const express = require("express");

const app = express();

const commentsRouter = require("./routes/comments")

const PORT = 3214

const getRootHandler = (req, res) => {
  res.send("Get root route");
};

app.get("/", getRootHandler)
app.use("/comments", commentsRouter)

// users

app.listen(PORT, ()=>{
    console.log(`Server is running on port: ${PORT}`);
})
