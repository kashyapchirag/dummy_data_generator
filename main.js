import express from 'express'
import mongoose from 'mongoose'
import  {employee}  from './models/employee.js';

const app = express()
const port = 3000;

app.set('view engine', 'ejs');


app.use(express.static('public'));
try{
    const conn = await mongoose.connect("mongodb://localhost:27017/company");
    console.log('db created!');
    
}catch(err){
    console.error(err)
}

const names = ["Harry", "Chirag", "Aman", "Rohit", "Neha", "Priya", "Kunal", "Sneha", "Arjun", "Simran"]
const lang = ["JavaScript", "Python", "Java", "C++", "Go", "Rust", "TypeScript"]
const cities = ["New York", "London", "Berlin", "Tokyo", "Bangalore", "Delhi", "Toronto"]
// salary 300000 to 9000000
const bool = [true, false];


let random = (min,max)=>{
    return Math.floor(Math.random()*(max-min+1)) + min;
}

app
    .get('/', async(req, res) => {
        let data = await employee.find();
        res.render('index', { data })
    })
    .get('/press', async (req, res) => {
        res.send('');
    })
    .post('/press', async (req, res) => {
        let a = await employee.find()
        if(a.length==0){
            for(let i=1;i<=10;i++){
                await employee.create({
                    name:names[random(0,names.length-1)],
                    salary:random(300000,9000000),
                    language:lang[random(0,lang.length-1)],
                    city:cities[random(0,cities.length-1)],
                    isManager:bool[random(0,bool.length-1)]
                })
            }
            console.log('data added successfully!');
            let data = await employee.find();
            console.log(data);
            
            

        }else{
            await employee.deleteMany({})
            console.log('data deleted successfully!');
            
        }
        // res.json(employee.find());
        res.redirect('/')
    })


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})