require('dotenv').config();
const cookieparser = require('cookie-parser');
const cors = require('cors');
const express = require('express');
const app = express();
const blogRoutes = require('./backend/routes/blogRoutes')
const authRoutes = require('./backend/routes/authRoutes');
const connectDB = require('./backend/config/dbConnect');


connectDB()
.then(() => console.log("✅ DB Connected"))
.catch(err => console.log("❌ DB Connection Error:", err));

app.use(cors({
    origin: ['http://localhost:5500',  'http://127.0.0.1:5500'],
    credentials: true
}))

app.use(express.json());
app.use(cookieparser());    



app.use('/api/auth', authRoutes);
app.use('/api/blogs', blogRoutes)


app.get('/api/auth/test', (req, res) => {
    res.json({ message: "Server is working ✅" });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀Server running on port ${PORT}`))

