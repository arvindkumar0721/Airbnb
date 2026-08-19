require("dotenv").config();
const initData = require("./data.js");
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

mongoose.set("strictQuery", false);

async function main() {
  await mongoose.connect(process.env.ATLASDB_URL);
}
main()
  .then((res) => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

const initDB = async () => {
  await Listing.deleteMany({});

  let ownerUser = await User.findOne({});
  if (!ownerUser) {
    ownerUser = new User({ email: "admin@gmail.com", username: "demouser" });
    ownerUser = await User.register(ownerUser, "demopassword");
  }

  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: ownerUser._id,
    geometry: {
      type: "Point",
      coordinates: [77.2090, 28.6139],
    },
  }));
  await Listing.insertMany(initData.data);
  console.log("data was innitialize");
  mongoose.connection.close();
};

initDB();
