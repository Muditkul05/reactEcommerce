import 'dotenv/config';
import Express from 'express'
import cors from 'cors'
import authRoutes from './routes/user.routes.js'
import productRoutes from './routes/products.routes.js'

const server = Express()

server.use(
    cors());
server.use(Express.json());


server.use("/users", authRoutes)
server.use('/products', productRoutes)

const PORT = process.env.PORT || 3000
server.listen(PORT, () => {
    console.log("Server running on 3000")
})