import { Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import About from "./pages/About"
import DirectorContainer from "./pages/DirectorContainer"
import DirectorList from "./pages/DirectorList"
import DirectorForm from "./pages/DirectorForm"
import DirectorCard from "./pages/DirectorCard"
import MovieForm from "./pages/MovieForm"
import MovieCard from "./pages/MovieCard"

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* Parent route: DirectorContainer renders on any /directors* path */}
        <Route path="/directors" element={<DirectorContainer />}>
          {/* index route = renders at the exact "/directors" path, inside DirectorContainer's <Outlet /> */}
          <Route index element={<DirectorList />} />
          <Route path="new" element={<DirectorForm />} />

          {/* Nested parent route: DirectorCard renders at /directors/:id, and itself has a nested Outlet */}
          <Route path=":id" element={<DirectorCard />}>
            <Route path="movies/new" element={<MovieForm />} />
            <Route path="movies/:movieId" element={<MovieCard />} />
          </Route>
        </Route>
      </Routes>
    </>
  )
}

export default App