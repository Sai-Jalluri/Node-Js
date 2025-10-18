
                                // node package manager

var http = require ("http")     

var uc = require("upper-case")

http.createServer((req , res) =>{
    res.write( uc.upperCase("hello world"))
    res.end()
}).listen(8080)


console.log("server running successfully")