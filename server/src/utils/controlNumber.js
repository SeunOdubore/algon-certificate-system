// src/utils/controlNumber.js
const crypto = require('crypto');

exports.generateControlNumber = (stateCode, lgCode) => {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  const hash = crypto.createHash('sha256').update(Date.now().toString()).digest('hex');
  const suffix = hash.substring(0, 5).toUpperCase();
  return `${stateCode.toUpperCase()}${lgCode.toUpperCase()}${randomNum}${suffix}`;
};