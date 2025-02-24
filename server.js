const express = require('express')
const app = express()


app.get('/', function (req, res) {
  res.send('Hello World')
})


app.get('/hello', function (req, res) {
    res.send('hye gaurav how are you !')
})

 
app.listen(3000,()=>{
  console.log('listening on port 3000');
})