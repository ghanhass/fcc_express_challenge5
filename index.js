var express = require('express');
var cors = require('cors');
require('dotenv').config()

var app = express();
const bodyParser = require("body-parser");
const multer = require("multer");
const upload = multer({
  dest: "./public/uploads/"
});

app.use(cors());
app.use(bodyParser.urlencoded({extended: "false"}));
app.use(bodyParser.json());
app.use('/public', express.static(process.cwd() + '/public'));

app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

app.post("/api/fileanalyse", upload.single("upfile"),(req, res)=>{
  let body = req.body;
  let file = req.file;
  console.log("file = ", file);
  console.log("body = ", body);

  let resObj = {
    name: file.originalname,
    type: file.mimetype,
    size: file.size
  }
  res.send(resObj);
  
});


const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('Your app is listening on port ' + port)
});
