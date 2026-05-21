const hashpass = require("../utils/hesh")
const newid = require("../utils/id")
const usershape = require("../models/user.model")
const token = require("../utils/token")
const AppError = require("../utils/AppErrors")

async function Register(username,password) {
    const chakuser = await usershape.getbyusername(username)

    if(chakuser) {
        throw new AppError("Username bizi",409)
    }

    const newhashpass = await hashpass.hashpassword(password)

    const iduser = newid.generateID("u")
    
    const userObject = {
        id: iduser,
        username: username,
        password: newhashpass,
        createdAt: new Date().toISOString()
    }

    await usershape.creatuser(userObject)

    const RegisterWithoutPassword = {
         id: userObject.id,
         username: userObject.username,
         createdAt: userObject.createdAt
}

    return RegisterWithoutPassword
}

async function Login(username,password) {
    const user = await usershape.getbyusername(username)

    if(!user) {
        throw new AppError("Invalid username or password", 401)
    }

    const ispassword = await hashpass.comparepassword(password,user.password)

    if(!ispassword) {
        throw new AppError("Invalid username or password", 401)
    }

    const usertoken = token.signjwt({id: user.id, username: user.username})

    const LoginuserwithoutPassword = {
        id: user.id,
        username: username,
        createdAt: user.createdAt,
    }

    return {
        user: LoginuserwithoutPassword,
        token: usertoken,
    }
}

module.exports = {
    Register,
    Login,
}