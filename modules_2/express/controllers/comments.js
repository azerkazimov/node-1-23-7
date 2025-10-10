const getCommentsHandler = (req, res) => {
  res.send("Get comment route");
};
const postCommentsHandler = (req, res) => {
  res.send("Post comment route");
};
const getCommentHandler = (req, res) => {
  console.log(req.params);

  res.send(`Get comment route. Comment ID: ${req.params.commentsId}`);
};
const deleteCommentHandler = (req, res) => {
  res.send(`Delete comment route. Comment ID: ${req.params.commentsId}`);
};

module.exports = {
  getCommentsHandler,
  postCommentsHandler,
  getCommentHandler,
  deleteCommentHandler,
};
