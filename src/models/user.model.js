const fileDB = require("../utils/fileDB")
const FILENAME = "users.json"

async function getbyID(id) {
    const users = await fileDB.readJson(FILENAME)
    return users.find(user => user.id === id) || null
}

async function getbyusername(username) {
    const users = await fileDB.readJson(FILENAME)
    return users.find(user => user.username.toLowerCase() === username.toLowerCase()) || null
}

async function creatuser(userdata) {
    const users = await fileDB.readJson(FILENAME)
    users.push(userdata)
    await fileDB.writeJson(FILENAME,users)
    return userdata
}

module.exports = {
    getbyID,
    getbyusername,
    creatuser,
}
