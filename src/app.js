
import express from "express"
import cors from 'cors'
import authRoute from "./routes/authRoute.js"
import dashboardRoute from "./routes/dashboardRoute.js"
import shopRoute from "./routes/shopRoute.js"
import productRoute from "./routes/productRoute.js"
const app = express();

app.use(express.json())
app.use(cors())

//Authorization routes
app.use("/api/auth",authRoute)
app.use("/api/dashboard",dashboardRoute)


//Shop routes
app.use("/api/shop", shopRoute);


//Product Routes
app.use("/api/product", productRoute);

export default app