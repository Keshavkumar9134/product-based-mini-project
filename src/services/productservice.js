const products = require("../data/product");

//read all data
exports.getallproducts = ()=>[...products];
//single data
exports.getproductbyid = (id) => products.find(x=>x.id===id);
//add product
exports.addproduct = (newproduct)=>{
    products.push(newproduct);
    return [...products];
}

//search
exports.sp = (keyword = "")=>{
    const k = keyword.toLocaleLowerCase();
    return products.filter(x=>x.name.toLowerCase().includes(k));
}