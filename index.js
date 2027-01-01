require('dotenv').config()
const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Hello World!')
})
app.get('/twitter', (req, res) => {
    res.send('sumitdotcom')
})
app.get('/login', (req, res) => {
    res.send('<h1>PLEASE LOGIN AT CHAI AUR CODE</h1>')
})
app.get('/youtube',(req,res)=>{
    res.send("<h2> CHAI AUR CODE </h2>")
})
app.listen(process.env.PORT, () => {    // replace port by process.env.PORT
    console.log(`Example app listening on port ${port}`)
}) 