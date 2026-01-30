Features Implemented
- Mock API using in-memory data (fetchCases, fetchCaseDetail, updateCaseStatus)
- React Router navigation (/, /cases/:caseId)
  
Trade-offs Made
- Mock API only in memory — no real backend or database persistence
- Simple form validation using React Hook Form only; no schema validation like Yup
- Notifications are toasts only; no inline success messages
- DataTable is simple and reusable but lacks sorting, filtering, or pagination

What I Would Improve With More Time
- Sorting, filtering, pagination
- Dynamic columns for reuse across different datasets
- Better Error Handling: network error retries, offline handling
- Use Zod or Yup for robust validation
- Loading skeletons for slow network requests
