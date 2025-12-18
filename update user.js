// Manjeet follows Amit
db.users.updateOne(
  { username: "Manjeet" },
  { $push: { following: db.users.findOne({ username: "Amit" })._id } }
);

// Amit gets follower Manjeet
db.users.updateOne(
  { username: "Amit" },
  { $push: { followers: db.users.findOne({ username: "Manjeet" })._id } }
);
