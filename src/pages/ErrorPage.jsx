import NavBar from '../components/NavBar'

// catch-all page rendered by App.jsx's wildcard ("*") route
function ErrorPage() {
  return (
    <>
      <NavBar />
      <main>
        <h2>Oops! Looks like something went wrong.</h2>
      </main>
    </>
  )
}

export default ErrorPage