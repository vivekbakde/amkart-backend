import "dotenv/config"
import connectToDb from "./src/config/db.js"
import app from "./src/app.js"

const port = process.env.PORT

connectToDb();
app.listen(port,()=>{
    console.log("you are running on port 3000")
})