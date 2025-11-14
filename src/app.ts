import express from 'express';
import type { Application } from 'express';
import { Connectdb } from './db/db.ts';
import ProductRouter from './routes/productRoute.ts' ;

const app:Application = express();
Connectdb();


app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.use('/' , ProductRouter)






app.listen(3020, () => console.log('the server is running'))