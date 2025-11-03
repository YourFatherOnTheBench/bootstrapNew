
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
function Sorting({onSortChange}) {
    const handlesortChange = (event) => {
        const sortValue = event.target.value;
        onSortChange(sortValue);
      }
  return (
    <div className="my-3 form-floating">
    <select className="form-select" onChange={handlesortChange}>
                  <option value="1">Domyślne</option>
                  <option value="2">Cena rosnąco</option>
                  <option value="3">Cena malejąco</option>
                  <option value="4">Nazwa A-Z</option>
                  <option value="5">Nazwa Z-A</option>

                </select>
                <label htmlFor="searchInput" className="mx-2">Sortowanie</label>
    </div>
  )
}
export default Sorting;