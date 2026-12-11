// product.controller file er moddhe sob somoy product er CRUD(e.g:create,get,put,delete ai operation gula rakha hoi)

import { IncomingMessage, ServerResponse } from 'http';
import { productService } from '../service/product.service';
import type { Iproduct } from '../types/product';
import { bodyParser } from '../utils/parseBody';

const productController = async(req:IncomingMessage,res:ServerResponse)=>{
 
   // /product -> GET, POST, PUT
    const url = req.url
    const method = req.method
    //get a singel product from a table
    const urlParams = url?.split('/');
    // ["", "products", "1"]
    const id = urlParams && urlParams[1] === "products" ? Number(urlParams[2]): null;
    // console.log(id);
    
//get all product
    if (url === '/products' && method ==='GET') {
        // const products = [
        //     {
        //         id:1,
        //         name: "product-1",
        //         price: 20
        //     },{
        //         id:2,
        //         name: "product-2",
        //         price: 30,
        //         dx: 90
        //     }

        // ];

    const products = productService();
    res.writeHead(200,{"content-type" : "application/json"});
    res.end(JSON.stringify({
        message:"product retrive succesfully",
        data: products,
   }),
    );
  } else if(method === "GET" && id !== null) {    
    const products = productService(); // [{},{},{}]
    const product = products.find((p: Iproduct ) => p.id === id)
    res.writeHead(200,{"content-type" : "application/json"});
    res.end(JSON.stringify({
        message:"product retrive succesfully",
        data: product,
   }),
    );
  } else if(method === "POST" && url === "/products") {
    // "abcd" => "a", "b", "c", "d" => "abc"
    const body = await bodyParser(req);
    console.log(body);
    

     res.writeHead(201,{"content-type" : "application/json"}); //201 is created CURD number
    res.end(JSON.stringify({
        message:"product retrive succesfully",
        // data: product,
   }),
    );
  }
};
export default productController;