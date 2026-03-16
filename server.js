const express = require('express');
const app = express();

app.get('/',(req,res)=>{
    res.send("Hey!");
});

app.get('/test',(req,res)=>{
    res.json({
        message:"Testing"
    });
})

app.listen(3000,()=>{
    console.log("Server running at Port 3000");
})