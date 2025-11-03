import "./Price.css";
import Shop from "./ShopButton"
import ComponentWrapper from "../ComponentWrapper";
import 'bootstrap/dist/css/bootstrap.min.css';
function Price(props) {
    return(
        <ComponentWrapper className="d-flex row gx-0">
            <div className="col-9">
                <p className="text-dark h4">Cena: {props.cena} zł
                
                </p>
            </div>
            <div className="col-3">
                <Shop></Shop>
            </div>

        </ComponentWrapper>
    )

}
export default Price;