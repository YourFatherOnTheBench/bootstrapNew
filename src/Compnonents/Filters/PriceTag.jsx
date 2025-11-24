// PriceTag.js

import ComponentWrapper from "../ComponentWrapper";
import 'bootstrap/dist/css/bootstrap.min.css';
// Ensure you have the necessary Bootstrap CSS/Icons imported in your project
// import 'bootstrap/dist/css/bootstrap.min.css'; 

function PriceTag({ onFilterChange, currentSelections }) {
    
    // Define the price ranges and their unique keys
    const priceRanges = [
        { label: "Do 200 zł", key: "0-200", min: 0, max: 200 },
        { label: "200 zł - 400 zł", key: "200-400", min: 200, max: 400 },
        { label: "Powyżej 400zl", key: "400-9999", min: 400, max: Infinity },
       
    ];

    const handleCheckboxChange = (e) => {
        const { value, checked } = e.target;
        // The filter type is 'price', corresponding to the state key
        onFilterChange('price', value, checked);
    };

    return (
        <ComponentWrapper className="col-12 text-dark flex-fill rounded-3 type-box">
            <p className="h4 text-start">Cena</p>
                {priceRanges.map((range) => (
                    <div className="form-check" key={range.key}>
                        <input
                            className="form-check-input"
                            type="checkbox"
                            value={range.key}
                            id={`price-check-${range.key}`}
                            onChange={handleCheckboxChange}
                            checked={currentSelections.includes(range.key)} 
                        />
                        <label className="form-check-label" htmlFor={`price-check-${range.key}`}>
                            {range.label}
                        </label>
                    </div>
                ))}
            </ComponentWrapper>
    );
}

export default PriceTag;