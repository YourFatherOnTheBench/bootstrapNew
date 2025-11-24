import ComponentWrapper from "../ComponentWrapper";
import 'bootstrap/dist/css/bootstrap.min.css';

function FrameClock({onFilterChange, currentSelections })
{
    const frameclocks = ["3200","6000"];
    return (
        <ComponentWrapper className="col-12 text-dark flex-fill rounded-3 frameclock-box">
            <p className="h4 text-start">Taktowanie</p>
            {frameclocks.map(frameclock => (
                <div key={frameclock}>
                    <input
                     className="form-check-input "
                      type="checkbox" 
                      checked={currentSelections.includes(frameclock)}
                      id={frameclock}
                      onChange={(e) => onFilterChange("clock", frameclock, e.target.checked)}/>
                    <label  className="form-check-label h6 mx-1">{frameclock} MHz</label>
                </div>
            ))}
        </ComponentWrapper>
    )
}
export default FrameClock;