import "./product.css";
import Price from "./price.jsx";
function Product({title , idx}) {
    let oldPrices = ["24,999", "59,999", "18,999", "42,999"];
    let newPrices = ["19,999", "49,999", "14,999", "34,999"];
   let description = [
   [ "8,000 DPI, wireless connectivity","5 Programmable buttons"],
    ["M2 chip, 8GB RAM, 256GB storage", "Apple M2 processor"],
["Fresh, sweet and naturally delicious", "Rich in vitamins and fiber"],
["Ergonomic design, comfortable grip", "Durable and stylish design"]
];
    return (
        <div className="Product">
            <h4>{title}</h4>
            <p>{description[idx][0]}</p>
            <p>{description[idx][1]}</p>
            <Price oldPrices={oldPrices[idx]} newPrices={newPrices[idx]}/>
        </div>
    );
}

export default Product;