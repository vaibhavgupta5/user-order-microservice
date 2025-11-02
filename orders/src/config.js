export default {
  PORT: process.env.PORT || 4000,
  MONGO_URI: process.env.MONGO_URI || null,
  USERS_SERVICE_BASE_URL: process.env.USERS_SERVICE_BASE_URL || 'http://localhost:5000'
};
