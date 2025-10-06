const comments = require("./data");

function getHTML(req, res) {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html");
  res.write("<html><body><div>");
  res.write("<h1>Server is run</h1>");
  res.write("</div></body></html>");
  return res.end();
}

function getText(req, res) {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  return res.end("This is a plain page");
}

function getComments(req, res) {
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  return res.end(JSON.stringify(comments));
}

function postComments(req, res) {
  res.setHeader("Content-Type", "text/plain");
  if (req.headers["content-type"] === "application/json") {
    let comment = "";

    req.on("data", (chunk) => (comment += chunk));
    req.on("end", () => {
      try {
        comments.push(JSON.parse(comment));
        res.statusCode = 200;
        res.end("Comment was recieved");
      } catch (error) {
        res.statusCode = 400;
        res.end("data must be in JSON format");
      }
    });
  }
}

function notFound(req, res) {
  req.statusCode === 404;
  res.setHeader("Content-Type", "text/html");
  returnres.end("<h1>Page not found</h1>");
}

module.exports = {
  getComments,
  postComments,
  getHTML,
  getText,
    notFound,
};
