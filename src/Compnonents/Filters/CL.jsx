import ComponentWrapper from "../ComponentWrapper";
import 'bootstrap/dist/css/bootstrap.min.css';

function CL({onFilterChange, currentSelections })
{
    const cls = ["16","20","30"];
    return (
        <ComponentWrapper className="col-12 text-dark flex-fill rounded-3 cl-box">
            <p className="h4 text-start">Opóźnienia</p>
            {cls.map(cl => (
                <div key={cl}>
                    <input className="form-check-input " 
                    type="checkbox"
                    id={cl}
                    checked={currentSelections.includes(cl)}
                    onChange={(e) => onFilterChange("cl", cl, e.target.checked)} />
                    <label className="form-check-label h6 mx-1">CL{cl}</label>
                </div>
            ))}
        </ComponentWrapper>
    )
}
export default CL;