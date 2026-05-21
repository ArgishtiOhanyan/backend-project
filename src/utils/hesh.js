const bcrypt = require("bcrypt")

async function hashpassword (password) {
    const salt = await bcrypt.genSalt(10)
    return bcrypt.hash(password,salt)
}

async function comparepassword(password,hashedpassword) {
    return bcrypt.compare(password,hashedpassword)
}

module.exports = {
    hashpassword,
    comparepassword,
}