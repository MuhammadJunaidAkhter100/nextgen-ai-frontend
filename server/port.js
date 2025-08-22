const dotenv = require('dotenv');
const argv = require('./argv');

// Load environment variables from .env file
dotenv.config();

// Log for debugging
console.log('Process ENV PORT:', process.env.PORT);
console.log('argv.port:', argv.port);

module.exports = parseInt(argv.port || process.env.PORT || '3001', 10);
