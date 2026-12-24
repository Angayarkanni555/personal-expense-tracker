export default function Status({ loading }) {
  return loading ? (
    <p role="status">Loading...</p>
  ) : (
    <p role="alert">Sorry, we could not load this. Please check your internet and refresh.</p>
  )
}
