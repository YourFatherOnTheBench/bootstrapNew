import "./Type.css";
import ComponentWrapper from "../ComponentWrapper";
import 'bootstrap/dist/css/bootstrap.min.css';
function Type({onFilterChange, currentSelections })
{
    const types = ["DDR4", "DDR5"];
    return (
        <ComponentWrapper className="col-12 text-dark flex-fill rounded-3 type-box">
            <p className="h4 text-start">Rodzaj pamieci</p>
            {types.map(type => (
                <div key={type}>
                    <input className="form-check-input " 
                    type="checkbox"
                    id={type}
                    checked={currentSelections.includes(type)}
                    onChange={(e) => onFilterChange("type", type, e.target.checked)}

                     />
                    <label className="form-check-label h6 mx-1">{type}</label>
                </div>
            ))}
        </ComponentWrapper>
    )   

}
export default Type;