import "./Memory.css"
import ComponentWrapper from "../ComponentWrapper";
import 'bootstrap/dist/css/bootstrap.min.css';

function Memory({onFilterChange, currentSelections })
{
    const memories = ["16", "32", "64"];
    return (
        <ComponentWrapper className="col-12 text-dark flex-fill rounded-3 memory-box">
            <p className="h4 text-start">Pojemnosc pamieci</p>
            {memories.map(memory=> (

                <div key={memory}>
                    <input className="form-check-input "
                     type="checkbox"
                      id={memory}
                        checked={currentSelections.includes(memory)}
                      onChange={(e) => onFilterChange("memory", memory, e.target.checked)}/>
                    <label className="form-check-label h6 mx-1">{memory} GB</label>
                </div>
            ))}
        </ComponentWrapper>
    )
}
export default Memory;