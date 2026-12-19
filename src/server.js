import "dotenv/config"
import app from "./app.js"
import job from "./jobs/expiredAppointments.js"

const PORT = process.env.SERVER_PORT || 3000

console.log("Starting server...")
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running in port: ${PORT}\nlink: ${process.env.SERVER_HOST}`)
})


job.expiredAppointments()
