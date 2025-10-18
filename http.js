            //    HTTP ( hyper text transfer protocol)

const http = require ("http")

const myserver = http.createServer((request ,response)=>{
    response.write ("welcome to node js file")
    response.end()
})
myserver.listen(5500)