import Box from "./Compnonents/Box";
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from "./Compnonents/Navbar/NavBar";
import Firm from "./Compnonents/Filters/Firm";
import Memory from "./Compnonents/Filters/Memory";
import Type from "./Compnonents/Filters/Type";
import FrameClock from "./Compnonents/Filters/FrameClock";
import CL from "./Compnonents/Filters/CL";
import Sorting from "./Compnonents/Sorting/Sorting";

import { use, useState } from "react";

function App() {
   const [RamList, setRamList] = useState([
    {
      id: 1,
      title: "Kingston FURY 32GB (2x16GB) 3200MHz CL16 Beast Black",
      rating: "(56)",
      pojemnosc: "32",
      rodzaj: "DDR4",
      taktowanie: "3200",
      opoznienie: "16",
      cena: "249.00",
      image: "/Images/ram1.png",
    },
    {
      id: 2,
      title: "Lexar 32GB (2x16GB) 6000MHz CL30 Ares RGB",
      rating: "(45)",
      pojemnosc: "32",
      rodzaj: "DDR5",
      taktowanie: "6000",
      opoznienie: "30",
      cena: "299.00",
      image: "/Images/ram1.png",
    },
    {
      id: 3,
      title: "G.SKILL 16GB (2x8GB) 3200MHz CL16 Ripjaws V Black",
      rating: "(32)",
      pojemnosc: "16",
      rodzaj: "DDR4",
      taktowanie: "3200",
      opoznienie: "16",
      cena: "229.00",
      image: "/Images/ram1.png",
    },
    {
      id: 4,
      title: "Patriot 32GB (2x16GB) 6000MT/s CL30 Venom",
      rating: "(23)",
      pojemnosc: "32",
      rodzaj: "DDR5",
      taktowanie: "6000",
      opoznienie: "30",
      cena: "349.00",
      image: "/Images/ram1.png",
    },
    {
      id: 5,
      title: "Patriot 32GB (2x16GB) 3200MHz CL16 Viper Steel",
      rating: "(12)",
      pojemnosc: "32",
      rodzaj: "DDR4",
      taktowanie: "3200",
      opoznienie: "16",
      cena: "199.00",
      image: "/Images/ram1.png",
    },
    {
      id: 6,
      title: "Corsair 32GB (2x16GB) 6000MT/s CL30 Venom",
      rating: "(5)",
      pojemnosc: "32",
      rodzaj: "DDR4",
      taktowanie: "3200",
      opoznienie: "20",
      cena: "219.00",
      image: "/Images/ram1.png",
    },
    {
      id: 7,
      title: "Patriot 16GB (2x8GB) 3200MHz CL16 Viper Steel",
      rating: "(12)",
      pojemnosc: "16",
      rodzaj: "DDR4",
      taktowanie: "3200",
      opoznienie: "16",
      cena: "199.00",
      image: "/Images/ram1.png",
    },
    {
      id: 8,
      title: "Patriot 32GB (2x16GB) 6000MT/s CL30 Venom",
      rating: "(5)",
      pojemnosc: "32",
      rodzaj: "DDR4",
      taktowanie: "3200",
      opoznienie: "20",
      cena: "219.00",
      image: "/Images/ram1.png",
    },
    {
      id: 9,
      title: "Patriot 16GB (2x8GB) 3200MHz CL16 Viper Steel",
      rating: "(12)",
      pojemnosc: "16",
      rodzaj: "DDR4",
      taktowanie: "3200",
      opoznienie: "16",
      cena: "199.00",
      image: "/Images/ram1.png",
    },
    {
      id: 10,
      title: "Kingston FURY 64GB (4x16GB) 3200MHz CL20 Impact",
      rating: "(5)",
      pojemnosc: "64",
      rodzaj: "DDR4",
      taktowanie: "3200",
      opoznienie: "20",
      cena: "219.00",
      image: "/Images/ram1.png",
    },
  ]);
  const [filters, setFilters] = useState({
  firm: [],      // ["Kingston", "Patriot"]
  memory: [],    // ["16", "32"]
  type: [],      // ["DDR4", "DDR5"]
  clock: [],     // taktowanie
  cl: []         // opoznienie
  });
  const handleFilterChange = (filterType, value, checked) => {
  setFilters((prev) => {
    const newValues = checked
      ? [...prev[filterType], value] 
      : prev[filterType].filter((v) => v !== value); 

    return { ...prev, [filterType]: newValues };
    });
  };
  const [searchValue, setSearchValue] = useState("");
  const [sortOption, setSortOption] = useState("");



  const filteredRam = RamList.filter(ram => {

    const searchMatch =
      searchValue.trim() === "" ||
      ram.title.toLowerCase().includes(searchValue.toLowerCase());

    const firmMatch = filters.firm.length === 0 || filters.firm.some(title => ram.title.includes(title));
    const memoryMatch = filters.memory.length === 0 || filters.memory.includes(ram.pojemnosc);
    const typeMatch = filters.type.length === 0 || filters.type.includes(ram.rodzaj);
    const clockMatch = filters.clock.length === 0 || filters.clock.includes(ram.taktowanie);
    const clMatch = filters.cl.length === 0 || filters.cl.includes(ram.opoznienie);

    return searchMatch && firmMatch && memoryMatch && typeMatch && clockMatch && clMatch;
  });
  if(sortOption === "1") {
    }
    if (sortOption === "2") {
      filteredRam.sort((a, b) =>
        parseFloat(a.cena.replace(",", ".")) - parseFloat(b.cena.replace(",", "."))
      );
    }

    if (sortOption === "3") {
      filteredRam.sort((a, b) =>
        parseFloat(b.cena.replace(",", ".")) - parseFloat(a.cena.replace(",", "."))
      );
    }

    if (sortOption === "4") {
      filteredRam.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sortOption === "5") {
      filteredRam.sort((a, b) => b.title.localeCompare(a.title));
    }














  const addProduct = (e) => {
    e.preventDefault();
    const title = document.getElementById("titleInput").value;
    const rodzaj = document.getElementById("rodzajInput").value;
    const taktowanie = document.getElementById("taktowanieInput").value;
    const pojemnosc = document.getElementById("pojemnoscInput").value;
    const opoznienie = document.getElementById("opoznienieInput").value;
    const cena = document.getElementById("cenaInput").value;
    const newProduct = {
      id: RamList.length + 1,
      title: title,
      rating: "(0)",
      pojemnosc: pojemnosc,
      rodzaj: rodzaj,
      taktowanie: taktowanie,
      opoznienie: opoznienie,
      cena: cena,
      image: "/Images/ram1.png",
    };
    setRamList([...RamList, newProduct]);
  }


  return (
    <div className="container-fluid">
      <NavBar onSearch={setSearchValue}></NavBar>
      <div className="row mx-5 my-2">
       
        <div className="col-2 border border-secondary rounded-5 position-sticky mt-3 align-self-start col-md-3 col-xl-2 d-xl-block d-none">
          <button
            className="btn btn-secondary d-xl-none w-75 mb-2 mx-3 mt-3 text-center"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#filtersMenu"
            aria-expanded="false"
            aria-controls="filtersMenu"
          >
            Filtrowanie ▼
          </button>
          <div className="collapse d-xl-block" id="filtersMenu">
            <p className="h2 text-center ">Filtrowanie</p>
            <Firm onFilterChange={handleFilterChange} />
            <Memory onFilterChange={handleFilterChange}></Memory>
            <Type onFilterChange={handleFilterChange}></Type>
            <FrameClock onFilterChange={handleFilterChange}></FrameClock>
            <CL onFilterChange={handleFilterChange}></CL>
           </div>

          <div>
            <p className="h3 text-center ">Dodaj produkt</p>
            <form className="m-3 input-group">
              <div className="row">
                <input type="text" className="form-control mb-2 col-12 w-75" placeholder="Nazwa" id="titleInput" />
              
              <input type="text" className="form-control mb-2 col-12 w-75" placeholder="Rodzaj (DDR4/DDR5)" id="rodzajInput" />
              <input type="text" className="form-control mb-2 col-12 w-75" placeholder="Taktowanie (MHz)" id="taktowanieInput" />
              <input type="text" className="form-control mb-2 col-12 w-75" placeholder="Pojemność (GB)" id="pojemnoscInput" />
              <input type="text" className="form-control mb-2 col-12 w-75" placeholder="Opóźnienie (CL)" id="opoznienieInput" />
              <input type="text" className="form-control mb-2 col-12 w-75" placeholder="Cena (PLN)" id="cenaInput" />
              <button type="submit" className="btn btn-primary rounded col-6" onClick={addProduct} >Dodaj Produkt</button>
              </div>

            </form>
          </div>
        </div>
         

        
        
        
        <div className="col-10 col-xl-10 col-md-12 boxes">

              {/* Sorting row */}
              <div className="row mb-3">
                <div className="col-12 justify-content-start">
                  <Sorting onSortChange={setSortOption} />
                </div>
              </div>

              {/* Product grid */}
              <div className="row">
                {filteredRam.map((ram) => (
                  <div className="col-lg-4 col-sm-12 col-md-5 col-xl-4 col-xxl-3 " key={ram.id}>
                    <Box
                      source={ram.image}
                      title={ram.title}
                      rating={ram.rating}
                      pojemnosc={ram.pojemnosc}
                      rodzaj={ram.rodzaj}
                      taktowanie={ram.taktowanie}
                      opoznienie={ram.opoznienie}
                      cena={ram.cena}
                    />
                  </div>
                ))}
              </div>

            </div>

      </div>
    </div>
  );
}

export default App
