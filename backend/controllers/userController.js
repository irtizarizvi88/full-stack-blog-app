const bcrypt = require('bcrypt');
const express = require('express');
const jwt = require('jsonwebtoken')
const app = express();
const salt = 10;

//-----------------Local Files--------------
const User = require('../models/user')

//------------------Signup------------------

const signup = async(req, res) => {

    try {
    // Destructuing
    const {name, email, password} = req.body;
    
    // Checking if email exists
    const existingEmail = await User.findOne({email});
    if(existingEmail) {
       return res.status(400).send({message: "Email already exists"})
    }

    // Hashing the password
    const hashedPassword = await bcrypt.hash(password, salt);

    // save User Data
    const newUser = new User ({
        name,
        email,
        password: hashedPassword
    })
    await newUser.save()
    res.status(201).send({message: "User registered successfully"})
}   
    catch (err) {
        res.status(500).send({message: "Error saving user", error: err.message})
    }
}
    
//------------------Login------------------

const login = async(req, res) => {
    
    // Destructring
    try {
    const {email, password} = req.body;

    // Check email in database
    const foundUser = await User.findOne({email});
    if(!foundUser) {
        return res.status(400).send({message: "Email not found"});
    }

    // Compare Password
    const isMatch = await bcrypt.compare(password, foundUser.password)
    if(!isMatch) {
        return res.status(400).send({message: "Invalid password"})
    }
  
    // JWT Sign
    const token = jwt.sign(
        {id: foundUser._id},
        process.env.JWT_SECRET,
        {expiresIn: '1d'}
    );

    // Cookie parser
    res.cookie('token', token, {
        httpOnly: true, 
        secure: false,
        sameSite: 'Lax',
        path: '/',
        maxAge: 24 * 60 * 60 * 1000 
    })

    res.status(200).json({
        message: 'Login Successful',
        token,
    });
     } catch (err) {
        res.status(500).send({message: "Server error", error: err.message})
    }
}

module.exports = {signup, login};