const express = require('express');
const app = express();
app.get('/health ', function(req, res) {
  res.status(200).send('OK');
});
const kidneyid= req.query.kidneyid;
const username = req.headers.username;
const password = req.headers.password;

if (!kidneyid || !username || !password) {
  return res.status(400).send('Missing required parameters');   }
  app.listen(3000, () => {
  console.log('Server is running on port 3000');});

//middleware to handle 404 errors more to   check authentication
// dumb way of doing it 
//
app.get("\ health checkup", userMiddleware,KidneyMiddleware,function (req, res)) {
    res.status(200).send('Health checkup successful');
    };

app.get('/health-checkup',function (req, res, next) {
    console.log('Health checkup endpoint hit');
    next();
},function (req, res,next) {
    res.status(200).send('Health checkup successful');
});

function userMiddleware(req, res, next) {
    if(username!= "aman" || password != "1234") {
        return res.status(401).send('Unauthorized');
    };
} else {
    next();
}

app.use((req, res) => {