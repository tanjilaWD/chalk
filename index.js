const express = require('express');
const app = express();
const chalk = require('chalk');

app.get('/products', (req,res)=>{
    res.send('list all the products')
});

app.listen(9999, () => {
   console.log(chalk.blue.underline.bold(`server is running at http://localhost:9999`));
});
