db.posts.insertOne({
  _id: ObjectId(),
  userId: db.users.findOne({ username: "Manjeet" })._id,
  content: "Hello! This is my first post 🚀",
  images: [],
  likes: [],
  comments: [],
  createdAt: new Date()
});
