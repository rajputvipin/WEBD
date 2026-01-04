import "./Product.css";
import Price from "./Price.jsx";

function Product({title , idx}){
    let oldPrices =  ["12,495" , "10,820" , "599" , "1,599"];
    let newPrices = ["8,999" , "9,196" , "600" , "1600"];
    let description = ["8000 DPI", "intuitive surface", "designed for ipad pro", "wireless"];
    return (
        <div className="Product">
            <h4>{title}</h4>
            <p>{Description[idx]}</p>
            <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
            </div>
    );
}   

export default Product ;