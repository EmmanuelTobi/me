import express from 'express'
import cors from 'cors'
import { router } from './routes'
const app = express()

app.use(cors())
app.use(express.json())
app.use("/api", router);

const port = Number(process.env.PORT) || 3001
app.listen(port, () => {
  // server started
})
