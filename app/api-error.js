class ApiError extends Error {
  constructor(statusCode, message) {
    super(message); // gọi constructor của Error
    this.statusCode = statusCode;
  }
}

module.exports = ApiError;