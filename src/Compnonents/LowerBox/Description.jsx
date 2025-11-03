import "./Description.css";
import ComponentWrapper from "../ComponentWrapper";
import 'bootstrap/dist/css/bootstrap.min.css';
function Description(props) {

    return (
        <ComponentWrapper className="row font-family-Garamond">
            <p className="text-secondary text-wrap small lh-1 text-start gx-0">Pojemność całkowita: {props.pojemnosc} GB</p>
            <p className="small text-secondary float-left lh-1 text-start gx-0">Rodzaj pamięci: {props.rodzaj}</p>
            <p className="small text-secondary lh-1 text-start gx-0">Taktowanie: {props.taktowanie} MHz</p>
            <p className="small text-secondary lh-1 text-start gx-0">Opóźnienie: Cl {props.opoznienie}</p>
        </ComponentWrapper>
    )
}
export default Description;
