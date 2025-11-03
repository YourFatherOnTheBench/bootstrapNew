import "./Image.css";
import 'bootstrap/dist/css/bootstrap.min.css';
function ImageBox(prompt)
{
    return(

        <div className="md-3 w-100 m-20">
            <img src={prompt.image} alt="Produkt" className="img-fluid rounded mx-auto d-block"></img>
        </div>
    )
}
export default ImageBox;