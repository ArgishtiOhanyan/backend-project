const fs = require('fs').promises;
const path = require('path');
const AppError = require('./AppErrors');

const DATA_DIR = path.join(__dirname, '../../data');

async function readJson(filename) {
  try {
    const filePath = path.join(DATA_DIR, filename);
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw new AppError('reject read data', 500);
  }
}

async function writeJson(filename, data) {
  try {
    const filePath = path.join(DATA_DIR, filename);
    
    await fs.mkdir(DATA_DIR, { recursive: true });
    
    const jsonText = JSON.stringify(data, null, 2);
    
    await fs.writeFile(filePath, jsonText, 'utf-8');
    return true;
  } catch (error) {
    throw new AppError('reject in data', 500);
  }
}

module.exports = {
  readJson,
  writeJson
};