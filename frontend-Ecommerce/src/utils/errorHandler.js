

export const parseApiError = (error) => {
  if (error.response) {
    return error.response.data.message || "Something went wrong";
  } else if (error.request) {
    return "Server not responding. Please try again.";
  } else {
    return error.message;
  }
};