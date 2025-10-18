var url = require("url")

var adrs = "http://localhost:8080/home.html?year=2018&month=feb"

var sai = url.parse(adrs,true);

console.log(sai.host)

console.log(sai.pathname)

console.log (sai.search)