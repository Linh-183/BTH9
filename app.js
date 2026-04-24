    const express = require('express');
const session = require('express-session');
const loggerMiddleware = require('./middlewares/loggerMiddleware');
const errorHandler = require('./middlewares/errorMiddleware');

const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const heavyRoutes = require('./routes/heavyRoutes');

const app = express();
const PORT = 3000;

// Middlewares cơ bản
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cấu hình Session
app.use(session({
    secret: 'my_secret_key', // Trong thực tế nên dùng biến môi trường (.env)
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // false vì đang chạy HTTP (localhost)
}));

// Global Logger Middleware
app.use(loggerMiddleware);

// Routes
app.use('/', authRoutes);
app.use('/students', studentRoutes);
app.use('/', heavyRoutes);

// Global Error Handler
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});