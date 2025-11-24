import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import app from "./app.js";


const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

mongoose
    .connect(MONGODB_URI)
    .then(() => {
        console.log(" Connected to MongoDB");
        app.listen(PORT, () => {
            console.log(` Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error(" MongoDB connection error:", err.message);
        process.exit(1);
    });



// 1.register user
//Method: POST

//URL: http://localhost:5000/api/auth/register

//Body (JSON):

//{
//  "name": "Test User",
//  "email": "subhrajeet123@gmail.com",
//  "password": "password123"
//}

// 2.login user
//Method: POST

//URL: http://localhost:5000/api/auth/Login
//Body (JSON):
//{
//  "email": "test@example.com",
//  "password": "password123"
//}

// 3.get all users
//Method: GET
//URL: http://localhost:5000/api/users

// 4.get user by id
//Method: GET
//URL: http://localhost:5000/api/users/{id}
//Example: http://localhost:5000/api/users/64a7f0c2e1b8c2d5f4a3b2c1
