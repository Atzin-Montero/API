const mysql = require("mysql2")
const conexion = mysql.createConnection({
    host:"localhost",
    user:"usuario",
    password:"contraseña",
    database:"escuela"
});
conexion.connect((error) =>{
    if(error){
        console.log("Error en la conexion con MySQL: ", error); 
    } else {
        console.log("Conexion exitosa a MySQL");
    }
});
module.exports=conexion;