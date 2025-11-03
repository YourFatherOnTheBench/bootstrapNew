import "./ShopButton.css";
import shop from "../../assets/Images/shop.png";

function ShopButton() {
    return(
        <img src={shop} alt="shopping cart" className="buttonImage"></img>
    )
}
export default ShopButton;