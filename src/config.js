// Configuration for the application
const config = {
  appName: 'My React App',
  version: '1.0.0',
  environment: process.env.NODE_ENV || 'development',
  apiUrl: process.env.REACT_APP_API_URL || 'http://localhost:3000',
  debug: true
};

export default config;
