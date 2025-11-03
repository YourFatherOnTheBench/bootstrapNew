import "./NameTag.css";
import ComponentWrapper from "../ComponentWrapper";
import 'bootstrap/dist/css/bootstrap.min.css';
function NameTag(props)
{
    return(
        <ComponentWrapper className="col-12 text-dark flex-fill two-lines ">
            <p className="lead sm-small">{props.name}</p>
        </ComponentWrapper>
    )
}
export default NameTag;