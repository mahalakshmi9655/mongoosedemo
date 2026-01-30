const mongoose=require("mongoose")
const User=require("./usermodel") 
mongoose.connect("mongodb://127.0.0.1:27017/mymaha").then(()=>{
    console.log("connection success using mongoose lib")

}).catch(()=>{
    console.log("error connection") 

}) 
 const myinp=new User({
    sname:"mahalakshmi",
    age:15,
    addr:"annanagar,karur"
})  
myinp.save().then(()=>{
    console.log("success")

}).catch((err)=>{
    console.log("error:",err)
})                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       