import "./Firm.css";
import ComponentWrapper from "../ComponentWrapper";
import 'bootstrap/dist/css/bootstrap.min.css';

function Firm({ onFilterChange , currentSelections })
{
    const firms = ["Corsair", "G.SKILL", "Kingston", "Patriot","Lexar"];
    return (
        <ComponentWrapper className="col-12 text-dark flex-fill rounded-3 firm-box">
            <p className="h4 text-start">Producent</p>

            {firms.map(firm => (
                <div key={firm}>
                <input
                    className="form-check-input"
                    type="checkbox"
                    id={firm}
                    checked={currentSelections.includes(firm)}
                    onChange={(e) => onFilterChange("firm", firm, e.target.checked)}
                />
                <label className="form-check-label h6 mx-1">{firm}</label>
                </div>
            ))}
            
        </ComponentWrapper>
    )
}
export default Firm;    