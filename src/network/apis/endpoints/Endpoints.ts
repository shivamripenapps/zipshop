// List all endpoints here
// @ts-check
import { HTTP_METHODS } from '../../middleware/HTTP_Methods';

// ******************
// Endpoint class takes 3 params in constructor ==> "endpoint", "http-method", "API-version"
// By default, version is set to v1
// ******************
export const API = {
  COMMON: {
    FETCH_USER_LIST: { endpoint: '/auth/admin-query', method: HTTP_METHODS.POST },
    FETCH_QUESTION_LIST: { endpoint: '/answer/query-answers', method: HTTP_METHODS.POST },
    SUBMIT_SINGLE_QUESTION: { endpoint: '/answer/submit-answer', method: HTTP_METHODS.PUT },
    SUBMIT_BULK_QUESTION: { endpoint: '/answer/answer-bulk-submit', method: HTTP_METHODS.POST },
    CREATE_PDF: { endpoint: '/answer/pdf-generation', method: HTTP_METHODS.GET },
  },
  AUTH: {
    EMAIL_LOGIN: { endpoint: '/auth/login', method: HTTP_METHODS.POST },
    PHONE_LOGIN: { endpoint: '/auth/login-with-otp', method: HTTP_METHODS.POST },
    LOGOUT: { endpoint: '/auth/logout', method: HTTP_METHODS.GET },
    REFRESH_TOKEN: { endpoint: '/auth/refresh-token', method: HTTP_METHODS.GET },
  },
  QUESTIONNAIRE: {
    FETCH_QUESTION_LIST: { endpoint: '/answer/query-answers', method: HTTP_METHODS.POST },
    UPLOAD_FILE: { endpoint: '/uploads/', method: HTTP_METHODS.POST },
    SUBMIT_SINGLE_QUESTION: { endpoint: '/answer/submit-answer', method: HTTP_METHODS.PUT },
    SUBMIT_BULK_QUESTION: { endpoint: '/answer/answer-bulk-submit', method: HTTP_METHODS.POST },
  },
  PROFILE: {
    FETCH_PROFILE: { endpoint: '/auth/profile-details', method: HTTP_METHODS.GET },
    UPDATE_PROFILE: { endpoint: '/auth/profile-update', method: HTTP_METHODS.PUT },
  },
  ANM: {},
};