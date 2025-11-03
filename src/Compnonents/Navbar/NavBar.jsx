import "./NavBar.css";
import 'bootstrap/dist/css/bootstrap.min.css';

function NavBar({onSearch})
{

    const handleChange = (e) =>
    {
        e.preventDefault();
        let target = document.getElementById("searchbar");
        onSearch(target.value);
    };
    return(
        <nav className="navbar bg-light navbar-expand-lg">
            <div className="row n">
                
                <a href="#" className="h1 text-decoration-none col-4 col-sm-4">x-kom</a>
                <form className="col-8 row h-50 mt-2 col-sm-8 ">

                    <input className="form-control me-2 w-50 col-11" type="search" placeholder="Search" aria-label="Search" id="searchbar"/>
                    <button className="btn col-1" type="submit"><img src="/black_search.png" alt="" onClick={handleChange}></img></button>
                    
                </form>
            </div>
            
            
            
        </nav>

            );
}
export default NavBar;
