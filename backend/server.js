const express = require('express')
var cors = require('cors')
const app = express()
const port = 5000


app.use(cors);
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.post("/transaction", (req, res) => {
  const values = req.body
  console.log(values)
  res.send({...values, test: "test"})
});

app.post('/', (req, res) => {
  res.send('POST request to the homepage')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})