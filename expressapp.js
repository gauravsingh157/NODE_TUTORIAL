const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/gaurav', (req, res) => {
  res.send('Express is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. ..')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
