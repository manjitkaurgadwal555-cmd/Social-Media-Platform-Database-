db.comments.insertOne({
  _id: ObjectId(),
  postId: db.posts.findOne()._id,
  userId: db.users.findOne({ username: "Amit" })._id,
  commentText: "Nice post 👍",
  createdAt: new Date()
});
