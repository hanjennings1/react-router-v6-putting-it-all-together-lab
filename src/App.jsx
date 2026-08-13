import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import About from "./pages/About"
import DirectorContainer from "./pages/DirectorContainer"
import DirectorList from "./pages/DirectorList"
import DirectorForm from "./pages/DirectorForm"
import DirectorCard from "./pages/DirectorCard"
import MovieForm from "./pages/MovieForm"
import MovieCard from "./pages/MovieCard"
import ErrorPage from "./pages/ErrorPage"

const App = () => {
  return (
    // BrowserRouter lives here (not main.jsx) so App is self-contained and testable
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* Parent route: DirectorContainer renders on any /directors* path */}
        <Route path="/directors" element={<DirectorContainer />}>
          {/* index = renders at exact "/directors" path */}
          <Route index element={<DirectorList />} />
          <Route path="new" element={<DirectorForm />} />

          {/* Nested parent: DirectorCard renders at /directors/:id, has its own nested Outlet */}
          <Route path=":id" element={<DirectorCard />}>
            <Route path="movies/new" element={<MovieForm />} />
            <Route path="movies/:movieId" element={<MovieCard />} />
          </Route>
        </Route>

        {/* Wildcard: catches any unmatched path, must stay last */}
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App