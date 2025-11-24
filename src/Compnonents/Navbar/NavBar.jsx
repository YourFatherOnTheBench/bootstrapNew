import "./NavBar.css";
import 'bootstrap/dist/css/bootstrap.min.css';

function NavBar({ onSearch }) {
  
  const handleChange = (e) => {
    const val = e.target.value;
    onSearch(val);
  };

  return (
    <nav className="navbar bg-light navbar-expand-lg shadow-sm mb-3">
      <div className="container-fluid">
        <div className="d-flex align-items-center col-4 col-sm-3">
          <a href="#" className="h2 text-decoration-none text-dark fw-bold m-0">
            x-kom
          </a>
        </div>
        <div className="col-8 col-sm-9">
          <form className="d-flex w-100" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">

              <input
                className="form-control border-start-0 ps-2"
                type="search"
                placeholder=" Search products"
                aria-label="Search"
                onChange={handleChange} // <--- THIS IS THE KEY FIX
              />
            </div>
          </form>
        </div>

      </div>
    </nav>
  );

}
export default NavBar;
