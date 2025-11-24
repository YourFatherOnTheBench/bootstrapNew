import Box from "./Compnonents/Box";
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import NavBar from "./Compnonents/Navbar/NavBar";
import Firm from "./Compnonents/Filters/Firm";
import Memory from "./Compnonents/Filters/Memory";
import Type from "./Compnonents/Filters/Type";
import FrameClock from "./Compnonents/Filters/FrameClock";
import CL from "./Compnonents/Filters/CL";
import Sorting from "./Compnonents/Sorting/Sorting";

import { use, useState } from "react";
import Price from "./Compnonents/LowerBox/Price";
import PriceTag from "./Compnonents/Filters/PriceTag";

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
      image: "/Images/ram4.png",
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
      image: "/Images/ram5.png",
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
      image: "/Images/ram2.png",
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
      image: "/Images/ram3.png",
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
      image: "/Images/ram6.png",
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
      image: "/Images/ram4.png",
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
      image: "/Images/ram2.png",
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
      image: "/Images/ram5.png",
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
      image: "/Images/ram3.png",
    },
  ]);
  const [filters, setFilters] = useState({
  firm: [],      // ["Kingston", "Patriot"]
  memory: [],    // ["16", "32"]
  type: [],      // ["DDR4", "DDR5"]
  clock: [],     // taktowanie
  cl: [],         // opoznienie,
  price: []     // cena [0-200, 200-400, 400+]
  });


  const [searchValue, setSearchValue] = useState("");
  const [sortOption, setSortOption] = useState("");



  
  const handleFilterChange = (filterType, value, checked) => {
  setFilters((prev) => {
    const newValues = checked
      ? [...prev[filterType], value] 
      : prev[filterType].filter((v) => v !== value); 

    return { ...prev, [filterType]: newValues };
    });
  };


const filteredRam = RamList.filter(ram => {

    const searchMatch =
      searchValue.trim() === "" ||
      ram.title.toLowerCase().includes(searchValue.toLowerCase());

    const firmMatch = filters.firm.length === 0 || filters.firm.some(title => ram.title.includes(title));
    const memoryMatch = filters.memory.length === 0 || filters.memory.includes(ram.pojemnosc);
    const typeMatch = filters.type.length === 0 || filters.type.includes(ram.rodzaj);
    const clockMatch = filters.clock.length === 0 || filters.clock.includes(ram.taktowanie);
    const clMatch = filters.cl.length === 0 || filters.cl.includes(ram.opoznienie);


    const priceMatch = filters.price.length === 0 || filters.price.some(rangeKey => {
        
        const ramPrice = parseFloat(ram.cena);
        
        
        const [minStr, maxStr] = rangeKey.split('-');
        
        const minPrice = parseFloat(minStr);
        
        const maxPrice = maxStr === '9999' ? Infinity : parseFloat(maxStr); 

       
        return ramPrice >= minPrice && ramPrice < maxPrice;
    });


    return searchMatch && firmMatch && memoryMatch && typeMatch && clockMatch && clMatch && priceMatch;
});
  if(sortOption === "1") {
    }
    if (sortOption === "2") {
      filteredRam.sort((a, b) =>
        parseFloat(a.cena) - parseFloat(b.cena)
      );
    }

    if (sortOption === "3") {
      filteredRam.sort((a, b) =>
        parseFloat(b.cena) - parseFloat(a.cena)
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

   // SIdevbar
  const SidebarContent = () => (
    <div className="d-flex flex-column gap-3">
      <div>
        <h5 className="border-bottom pb-2 mb-3">Filtrowanie</h5>
        <div className="d-flex flex-column gap-2">
          <Firm onFilterChange={handleFilterChange} currentSelections={filters.firm} />
          <Memory onFilterChange={handleFilterChange}  currentSelections={filters.memory} />
          <Type onFilterChange={handleFilterChange} currentSelections={filters.type}  />
          <FrameClock onFilterChange={handleFilterChange} currentSelections={filters.clock}  />
          <CL onFilterChange={handleFilterChange}  currentSelections={filters.cl} />
          <PriceTag onFilterChange={handleFilterChange} currentSelections={filters.price} />
        </div>
      </div>

      <div className="mt-4">
        <h5 className="border-bottom pb-2 mb-3">Dodaj produkt</h5>
        <form className="d-flex flex-column gap-2" onSubmit={(e) => e.preventDefault()}>
          <input type="text" className="form-control form-control-sm" placeholder="Nazwa" id="titleInput" />
          <input type="text" className="form-control form-control-sm" placeholder="Rodzaj (DDR4)" id="rodzajInput" />
          <div className="d-flex gap-2">
            <input type="text" className="form-control form-control-sm" placeholder="MHz" id="taktowanieInput" />
            <input type="text" className="form-control form-control-sm" placeholder="GB" id="pojemnoscInput" />
          </div>
          <div className="d-flex gap-2">
             <input type="text" className="form-control form-control-sm" placeholder="CL" id="opoznienieInput" />
             <input type="text" className="form-control form-control-sm" placeholder="PLN" id="cenaInput" />
          </div>
          <button type="button" className="btn btn-primary btn-sm w-100 mt-2" onClick={addProduct}>
            <i className="bi bi-plus-circle me-2"></i>Dodaj
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="container-fluid bg-light min-vh-100 pb-5">
      <NavBar onSearch={setSearchValue} />

      <div className="container mt-3 d-lg-none">
        <button
          className="btn btn-outline-dark w-100 d-flex justify-content-between align-items-center shadow-sm bg-white"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#mobileFilters"
        >
          <span className="fw-bold"><i className="bi bi-sliders me-2"></i>Filtry i Opcje</span>
          <span className="badge bg-secondary rounded-pill">Menu</span>
        </button>
      </div>

      
      <div className="offcanvas offcanvas-start" tabIndex="-1" id="mobileFilters">
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title">Menu</h5>
          <button type="button" className="btn-close" data-bs-dismiss="offcanvas"></button>
        </div>
        <div className="offcanvas-body">
          
          <div className="mb-4">
             <label className="form-label fw-bold">Sortowanie:</label>
             <Sorting onSortChange={setSortOption} />
          </div>
          <SidebarContent />
        </div>
      </div>

      
      <div className="container mt-4">
        <div className="row">
          
          
          <div className="col-lg-3 d-none d-lg-block">
            <div className="bg-white p-4 rounded-3 shadow-sm border sticky-top" style={{ top: "20px", zIndex: 2 }}>
              <SidebarContent />
            </div>
          </div>

         
          <div className="col-12 col-lg-9">
            
            
            <div className="row mb-4 d-none d-lg-flex align-items-center">
              <div className="col-lg-4"> 
                 
                 <Sorting onSortChange={setSortOption} />
              </div>
              <div className="col-lg-8 text-end">
                 <p className="text-muted small">Znaleziono produktów: <strong>{filteredRam.length}</strong></p>
              </div>
            </div>

 
            <div className="row g-4">
              {filteredRam.map((ram) => (
                <div className="col-12 col-md-6 col-xl-4" key={ram.id}>
                  <div className="h-100"> 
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
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );

}
export default App;