class ApiError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }

  static notFound(msg = 'Not found')       { return new ApiError(msg, 404); }
  static unauthorized(msg = 'Unauthorized') { return new ApiError(msg, 401); }
  static forbidden(msg = 'Forbidden')       { return new ApiError(msg, 403); }
  static conflict(msg = 'Conflict')         { return new ApiError(msg, 409); }
  static badRequest(msg = 'Bad request')    { return new ApiError(msg, 400); }
}

module.exports = ApiError;
