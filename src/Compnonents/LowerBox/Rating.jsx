import "./Rating.css";
import fullStar from "../../assets/Images/fullstar.png";
import hollowStar from "../../assets/Images/hollowstar.png";
import halfstar from "../../assets/Images/halfstar.png";
import ComponentWrapper from "../ComponentWrapper";
import 'bootstrap/dist/css/bootstrap.min.css';
function Rating(props) {
    return (
        <ComponentWrapper className="col-12 m-20 gx-0 rating">
            <img src={fullStar} alt="Star" className="star image-fluid" />
            <img src={fullStar} alt="Star" className="star image-fluid" />
            <img src={fullStar} alt="Star" className="star image-fluid" />
            <img src={halfstar} alt="Star" className="star image-fluid" />
            <img src={hollowStar} alt="Star" className="star image-fluid" />
            <span>{props.rating}</span>
        </ComponentWrapper>
    )
}
export default Rating;