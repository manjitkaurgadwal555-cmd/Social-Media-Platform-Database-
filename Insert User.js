db.users.insertMany([
  {
    _id: ObjectId(),
    username: "Manjeet",
    email: "manjeet@gmail.com",
    password: "hashed_password_50",
    followers: [],
    following: [],
    createdAt: new Date()
  },
  {
    _id: ObjectId(),
    username: "Amit",
    email: "amit@gmail.com",
    password: "hashed_password_51",
    followers: [],
    following: [],
    createdAt: new Date()
  }
]);
