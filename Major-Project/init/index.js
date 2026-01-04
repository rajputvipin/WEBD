const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../Models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/WanderLust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  const dataToInsert = initData.data.map(item => {
    item.image = JSON.stringify(item.image);
    return item;
  });
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();