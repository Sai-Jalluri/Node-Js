var nodemailer = require("nodemailer")
const { getMaxListeners } = require("nodemailer/lib/xoauth2")

var transporter = nodemailer.createTransport ({
service :" gmail",
auth : {
    user : "7788sai123@gmail.com",
    pass : '7788'
}

})

var sent = {
    from : "7788sai123@gmail.com",
    to : "saijalluri77@gmail.com",
    subject : "testing mail",
    text : "how are you"
}

// transporter.SendMail(sent,(err , info)=>{
//     if (err){
//         console.log(err);
//     }
//     else{
//         console.log("email is sent" + info.response)
//     }
// })


