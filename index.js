// // // const http = require('node:http');

// // // const hostname = '127.0.0.1';
// // // const port = 3000;

// // // const server = http.createServer((req, res) => {
// // //   res.statusCode = 200;
// // //   res.setHeader('Content-Type', 'text/plain');
// // //   res.end('Hello, World!\n');
// // // });

// // // server.listen(port, hostname, () => {
// // //   console.log(`Server running at http://${hostname}:${port}/`);
// // // });
// // // if we want any fun to run without fun call
// // function foo(){
// //     console.log("Hello");
// //     //documnet convert html into object
// //     if(document.getElementById("tag1")){
// //     document.getElementById("tag1").innerHTML="Hello there!";
// //     }
// //     // in above line if we are executing javascript before body we can use ?with.only when in the script we use defer
// //     // if not it will not parse it and there will be error 


// // }; 
// // var productList= [];
// // function Loaddata(){
    
// //     document.getElementById("data").innerHTML=`
// //             <table>
// //         <thead>
// //             <tr>
// //                 <th>Product Name</th>
// //                 <th>Price</th>
// //                 <th>Description</th>
// //             </tr>
// //              <tr>
// //                 <th>car</th>
// //                 <th>2 lakhs</th>
// //                 <th>very good</th>
// //             </tr>
// //             <tr>
// //                 <th>car</th>
// //                 <th>2 lakhs</th>
// //                 <th>very good</th>
// //             </tr>
// //         </thead>
// //     </table>
    
// // `;
// // }
// // setTimeout(() => {
// //         foo();
// //         Loaddata();
// //     }, 2000);
// function foo() {
//             console.log("hello wor");
//             if (document.getElementById("tag1")) {
//                 document.getElementById("tag1").innerHTML = "Hello wor from JavaScript!";
//             }
//         }

//         setTimeout(foo, 5000);

//         var productList = [];

//         function loadProducts() {
//             // Show loading message immediately
//             document.getElementById("data").innerHTML = "LOADING DATA FROM SERVER";

//             // Simulate server call after 2 seconds
//             setTimeout(() => {
//                 productList = [
//                     {
//                         name: "product1",
//                         price: 20,
//                         description: "this is a good product",
//                     },
//                     {
//                         name: "product2",
//                         price: 30,
//                         description: "another awesome product",
//                     },
//                     {
//                         name: "product3",
//                         price: 40,
//                         description: "yet another great item",
//                     },
//                 ];
//                 loadData(); // Render table after data is loaded
//             }, 2000);
//         }

//         function loadData() {
//             if (productList.length === 0) {
//                 document.getElementById("data").innerHTML = "LOADING DATA FROM SERVER";
//                 return;
//             }

//             document.getElementById("data").innerHTML = `
//                 <table border="1" cellpadding="10">
//                     <thead>
//                         <tr>
//                             <th>Product</th>
//                             <th>Price</th>
//                             <th>Description</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         ${productList.map(product => {
//                             return `
//                                 <tr>
//                                     <td>${product.name}</td>
//                                     <td>${product.price}</td>
//                                     <td>${product.description}</td>
//                                 </tr>
//                             `;
//                         }).join('')}
//                     </tbody>
//                 </table>
//             `;
//         }

//         // Start everything
//         loadProducts();
const express = require('express');
const app = express();
const path = require('path');

// Serve static files from the 'public' folder
app.use(express.static(path.join(__dirname, '../public')));

app.listen(80, () => {
  console.log('Server is running on http://localhost');
});
