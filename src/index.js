const money = require("./utils/format");
const pst = require("./services/productservice");

try {
    // view
    console.log("all products:");
    console.log(pst.getallproducts());

    // add
    console.log("add products:");
    pst.addproduct({ id: "p4", name: "shoes", price: 8900, stock: 9 });
    console.log(pst.getallproducts());

    // search
    console.log("search:");
    console.log(pst.sp("lap"));
    console.log(pst.sp("mob"));

    // format helper example
    console.log("formatted price:", money(8900));
} catch (err) {
    console.error(err);
}
