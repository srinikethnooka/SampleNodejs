const express = require('express');
const app=express();
const PORT=3000;

//Addition endpoint: /add?a=10&b=5
app.get('/add',(req,res)=>{
    const a=parseInt(req.query.a);
    const b=parseInt(res.query.b);
    if(isNaN(a) || isNaN(a)){
        return res.status(400).json({error:'inavlid numbers'});
    }
    res.json({result: a+b});
}

);


//Subtract endpoint: /subtract?a=10&b=5
app.get('/subtract',(req,res)=>{
    const a=parseInt(req.query.a);
    const b=parseInt(res.query.b);
    if(isNaN(a) || isNaN(a)){
        return res.status(400).json({error:'inavlid numbers'});
    }
    res.json({result: a-b});
}

);

app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`);
}
);