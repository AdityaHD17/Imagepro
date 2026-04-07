import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import userRouter from './routes/userRoutes.js'
import imageRouter from './routes/imageroutes.js'

const PORT = process.env.PORT || 4000
const app = express()

app.use(express.json())
app.use(cors())

const startServer = async () => {
	try {
		await connectDB()
	} catch (error) {
		console.warn('⚠️  MongoDB connection failed. Server starting without DB.')
	}

	app.use('/api/user', userRouter)
	app.use('/api/image', imageRouter)
	
	try {
		app.get('/', (req, res) => {
			res.send('API working')
		})
		app.listen(PORT, () => {
			console.log(`✅ Server running on port ${PORT}`)
		})
	} catch (error) {
		console.error('Failed to start server:', error)
		process.exit(1)
	}
}

startServer()
