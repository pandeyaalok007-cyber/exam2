// Utility functions for the application
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

export const truncateText = (text, length = 50) => {
  return text.length > length ? text.substring(0, length) + '...' : text;
};

export const capitalizeString = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};
