import mongoose from "mongoose";

const database = process.env.MONGO_URI 

const connectToDb = () => {
    try {
        mongoose.connect(database).then(()=>{
            console.log("you have connected DB")
        }).catch(()=>{
            console.log("you have not connected DB")
            process.exit(1)
        })       
    } catch (error) {
        console.log(error)
    }
}

export default connectToDb