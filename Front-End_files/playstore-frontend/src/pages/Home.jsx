import { useEffect, useState } from "react";

import {
  getAllApplications,
  getApplicationsByCategory,
  getTopDownloads,
  getTopRated,
  searchApplications,
  filterByRating
} from "../api/applicationService";

import ApplicationCard from "../components/ApplicationCard";

const Home = () => {

  const [apps, setApps] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [topDownload, setTopDownload] = useState([]);

  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState(false);

  useEffect(() => {
    fetchHomeData();
  }, []);

  //  Live search with debounce
  useEffect(() => {


    const delay = setTimeout(() => {

      if (search.trim() === "") {
        fetchHomeData();
        return;
      }

      handleSearch();

    }, 300);

    return () => clearTimeout(delay);


  }, [search]);

  const fetchHomeData = async () => {


    try {

      const allApps = await getAllApplications();
      const rated = await getTopRated();
      const downloaded = await getTopDownloads();

      setApps(allApps);
      setTopRated(rated);
      setTopDownload(downloaded);

      setFiltered(false);

    } catch (err) {
      console.error(err);
    }


  };

  // SEARCH
  const handleSearch = async () => {


    try {

      const result = await searchApplications(search);

      setApps(result);
      setFiltered(true);

    } catch (err) {
      console.error("Search failed:", err);
    }


  };

  // CATEGORY FILTER
  const filterCategory = async (category) => {


    try {

      const results = await getApplicationsByCategory(category);

      setApps(results);
      setFiltered(true);

    } catch (err) {
      console.error("Category filter failed:", err);
    }


  };

  //  RATING FILTER
  const handleRatingFilter = async (rating) => {


    try {

      const results = await filterByRating(rating);

      setApps(results);
      setFiltered(true);

    } catch (err) {
      console.error("Rating filter failed:", err);
    }


  };

  return (


    <div className="container mt-4">

      <h1 className="mb-4 fw-bold">Play Store</h1>

      {/* SEARCH */}
      <div className="row mb-4">

        <div className="col-md-8">

          <div className="input-group">

            <input
              type="text"
              className="form-control"
              placeholder="Search apps..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="btn btn-primary"
              onClick={handleSearch}
            >
              Search
            </button>

          </div>

        </div>

      </div>

      {/* CATEGORY FILTER */}
      <div className="mb-3">

        <div className="btn-group">

          <button
            className="btn btn-outline-dark"
            onClick={() => filterCategory("Games")}
          >
            Games
          </button>

          <button
            className="btn btn-outline-dark"
            onClick={() => filterCategory("Education")}
          >
            Education
          </button>

          <button
            className="btn btn-outline-dark"
            onClick={() => filterCategory("Productivity")}
          >
            Productivity
          </button>

          <button
            className="btn btn-outline-dark"
            onClick={() => filterCategory("Entertainment")}
          >
            Entertainment
          </button>

          <button
            className="btn btn-dark"
            onClick={fetchHomeData}
          >
            All
          </button>

        </div>

      </div>

      {/* ⭐ RATING FILTER */}
      <div className="mb-4">

        <div className="btn-group">

          <button
            className="btn btn-outline-warning"
            onClick={() => handleRatingFilter(4)}
          >
            ⭐ 4+
          </button>

          <button
            className="btn btn-outline-warning"
            onClick={() => handleRatingFilter(3)}
          >
            ⭐ 3+
          </button>

          <button
            className="btn btn-outline-warning"
            onClick={() => handleRatingFilter(2)}
          >
            ⭐ 2+
          </button>

          <button
            className="btn btn-dark"
            onClick={fetchHomeData}
          >
            Reset
          </button>

        </div>

      </div>

      {/* TOP SECTIONS */}
      {!filtered && (

        <>
          <h3 className="mb-3 fw-bold">⭐ Top Rated Apps</h3>

          <div className="row g-3">

            {topRated.map(app => (
              <ApplicationCard
                key={app.id}
                app={app}
                onDownloadSuccess={fetchHomeData}
              />
            ))}

          </div>

          <hr className="my-4" />

          <h3 className="mb-3 fw-bold">🔥 Top Downloads</h3>

          <div className="row g-3">

            {topDownload.map(app => (
              <ApplicationCard
                key={app.id}
                app={app}
                onDownloadSuccess={fetchHomeData}
              />
            ))}

          </div>

          <hr className="my-4" />

        </>

      )}

      {/* SECTION HEADER */}
      {filtered ? (
        <h3 className="mb-3 fw-bold">Filtered Apps</h3>
      ) : (
        <h3 className="mb-3 fw-bold">📱 All Apps</h3>
      )}

      {/* APPS LIST */}
      <div className="row g-3">

        {apps.length === 0 ? (
          <p className="text-muted">No applications found.</p>
        ) : (
          apps.map(app => (

            <ApplicationCard
              key={app.id}
              app={app}
              onDownloadSuccess={fetchHomeData}
            />

          ))
        )}

      </div>

    </div>


  );

};

export default Home;
