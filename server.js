const express = require("express");
const app= express();
const port=3003;

console.log("Starting server...");
app.use(express.static("public"));

app.listen(port,()=>{
    console.log(`Server startde 🔥:${port}`);
}
);

