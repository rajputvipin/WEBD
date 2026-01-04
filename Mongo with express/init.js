const mongoose = require("mongoose");
const chat = require("./models/chat.js");


main().then(()=>{
    console.log("Connection successfull");
})
.catch((err)=>
    console.log(err));

async function main(){
    await mongoose.connect("mongodb:/127.0.0.1:27017/chat");
}

let chats = [
    {
        from : "Aman",
        to : "Vishal",
        message : "Hello Brother",
        created_at :new Date(),
    },
    {
        from : "Aman",
        to : "Vishal",
        message : "Hello Brother",
        created_at :new Date(),
    },
    {
        from : "neha",
        to : "Vanshika",
        message : "Hey",
        created_at :new Date(),
    },
    {
        from : "shruti",
        to : "sakshi",
        message : "What's up!",
        created_at :new Date(),
    },
    {
        from : "Arun",
        to : "Manoj",
        message : "Jai shri ram",
        created_at :new Date(),
    },
]

chat.insertMany([
]);
