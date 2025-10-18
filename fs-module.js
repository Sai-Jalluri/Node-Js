                            // fs module

          // read file

// const fs = require ("fs")

// fs.readFile("demo.text" , "utf8" , (err , data) =>{
//     if (err){
//         console.log(err)
//     }
//     console.log (data)
        
// })

//                 //   creating file

// const fs = require ("fs")

// fs.writeFile ("example.html", "utf8" , (err) =>{
//     if (err){
//         console.log(err)

//     }
//     console.log("file created successfully")

// }) 
//             //  creating dynamic content


// const fs = require ("fs")

// const content = "my name is sai , i am creating bynamic content"

// fs.writeFile ("example.html", content , (err) =>{
//     if (err){
//         console.log(err)

//     }
//     console.log("file created successfully")

// }) 

//                     // rename

// const fs = require ("fs")

// const content = "my name is sai , i am creating bynamic content"

// fs.rename (example.html ,"changed.html" ,(err) =>{
//     if (err){
//         console.log(err)

//     }
//     console.log("modified successfully")

// }) 

                        //   delete file



const fs = require ("fs")

const content = "my name is sai , i am creating bynamic content"

fs.unlink("changed.html" ,(err) =>{

    if (err){
        console.log(err)

    }
    console.log("file  deleted successfully")

}) 


