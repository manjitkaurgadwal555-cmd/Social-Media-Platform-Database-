db.messages.insertOne({
  _id: ObjectId(),
  senderId: db.users.findOne({ username: "Manjeet" })._id,
  receiverId: db.users.findOne({ username: "Amit" })._id,
  message: "Hey Amit! How are you?",
  createdAt: new Date()
});
