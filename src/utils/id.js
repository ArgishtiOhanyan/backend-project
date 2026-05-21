const crypt = require("crypt")

function generateID(prefix) {
    const randomstr = crypt.randomBytes(4).toString("hex")

    return `${prefix}_${randomstr}`
}

module.exports = generateID()