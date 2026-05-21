const jwt = require("jsonwebtoken")
const env = require("../config/env")

function signjwt(paylod) {
    return jwt.sign(paylod,env.JWT_SECRET, {expiresIn: "1d"})
}

function verifytoken(token) {
    try {
        return jwt.verify(token,env.JWT_SECRET)
    }catch (error){
        return null
    }
}

module.exports = {
    signjwt,
    verifytoken,
}