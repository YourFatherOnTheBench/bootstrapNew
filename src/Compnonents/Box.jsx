import "./Box.css";
import ImageBox from "./HigherBox/Image";
import NameTag from "./HigherBox/NameTag";
import Rating from "./LowerBox/Rating";
import Description from "./LowerBox/Description";
import Price from "./LowerBox/Price";
import ComponentWrapper from "./ComponentWrapper";

import 'bootstrap/dist/css/bootstrap.min.css';

function Box(props)
{

    return(
        <div className="box justify-content-center mb-2">
            <ImageBox image={props.source}></ImageBox>
            <NameTag name={props.title}></NameTag>
            {/* <Rating rating={props.rating}></Rating> */}
            <Description pojemnosc={props.pojemnosc} rodzaj={props.rodzaj} taktowanie={props.taktowanie} opoznienie={props.opoznienie}></Description>
            <Price cena={props.cena}></Price>
        </div>
    )
}


export default Box;