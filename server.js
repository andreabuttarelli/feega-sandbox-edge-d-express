const e=require('express')();e.get('/',(q,r)=>r.send('hello api'));e.listen(process.env.PORT||3000);
