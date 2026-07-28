const mongoose = require("mongoose")
mongoose.connect("mongodb://127.0.0.1:27017/FIND_USER",{

}).then(()=>{
    console.log("mongodb connected")
}).catch(()=>{
    console.log("mongodb not connected")
})