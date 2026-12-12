// src/utils/apiError.js
const BUSINESS_ERROR_LABELS = {
  STYLIST_OVERLAP: "ជាងកាត់សក់មានការណាត់ជួបជាន់ម៉ោងគ្នារួចហើយ។",
  OUTSIDE_WORKING_HOURS: "ម៉ោងដែលបានជ្រើសរើសនៅក្រៅម៉ោងធ្វើការ ឬជាថ្ងៃឈប់សម្រាករបស់ជាង។",
  CANCEL_TOO_LATE: "អតិថិជនមិនអាចលុប ឬប្តូរម៉ោងក្នុងរយៈពេលតិចជាង ២ ម៉ោងមុនម៉ោងចាប់ផ្តើមទេ។",
  INVALID_STATUS_TRANSITION: "ការផ្លាស់ប្តូរស្ថានភាពការណាត់ជួបនេះមិនត្រូវបានអនុញ្ញាតទេ។",
  STYLIST_NOT_OFFERING_SERVICE: "ជាងកាត់សក់នេះមិនផ្តល់សេវាកម្មដែលបានជ្រើសរើសទេ។",
};

export function formatApiError(error) {
  const status = error.response?.status;
  const data = error.response?.data || {};
  const code = data.code || null;

  return {
    status,
    code,
    message:
      (code && BUSINESS_ERROR_LABELS[code]) ||
      data.message ||
      "មានបញ្ហាក្នុងការទាក់ទងទៅកាន់ម៉ាស៊ីនមេ។",
    errors: data.errors || null,
  };
}