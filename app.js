const express = require("express")
const mysql= require("mysql2")
var bodyParser=require('body-parser')
var app=express()
var con=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'n0m3l0',
    database:'5IV9'
})
con.connect();

app.use(bodyParser.json())

app.use(bodyParser.urlencoded({
    extended:true
}))
app.use(express.static('public'))



app.post('/agregarUsuario',(req,res)=>{
        let nombre=req.body.nombre

        con.query('INSERT INTO usuario (nombre) VALUES (?)', [nombre], (err, respuesta, fields) => {
            if (err) {
                console.log("Error al conectar", err);
                return res.status(500).send("Error al conectar");
            }
           
            return res.send(`<h1>Nombre:</h1> ${nombre}`);
        });
   
})

app.listen(10000,()=>{
    console.log('Servidor escuchando en el puerto 10000')
})




app.get('/obtenerUsuario',(req,res)=>{
    con.query('select * from usuario', (err,respuesta, fields)=>{
        if(err)return console.log('ERROR: ', err);
        var userHTML=``;

        respuesta.forEach(user => {
            userHTML+= `<tr><td>${user.id_usuario}</td><td>${user.nombre}</td></tr>`;


        });

        return res.send(`<table>
                <tr>
                    <th>id</th>
                    <th>Nombre:</th>
                <tr>
                ${userHTML}
                </table>`
        );


    });
});




app.post('/borrarUsuario', (req, res) => {
    const id = req.body.id;
    con.query('DELETE FROM usuario WHERE id_usuario = ?', [id], (err, resultado, fields) => {
        if (err) {
            console.error('Error al borrar el usuario:', err);
            return res.status(500).send("Error al borrar el usuario");
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).send("Usuario no encontrado");
        }
        return res.send(`Usuario con ID ${id} borrado correctamente`);
    });
});




app.post('/borrarUsuarioPorNombre', (req, res) => {
    const nombre = req.body.nombre;
    con.query('DELETE FROM usuario WHERE nombre = ?', [nombre], (err, resultado, fields) => {
        if (err) {
            console.error('Error al borrar el usuario por nombre:', err);
            return res.status(500).send("Error al borrar el usuario por nombre");
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).send("Usuario no encontrado con ese nombre");
        }
        return res.send(`Usuario con nombre '${nombre}' borrado correctamente`);
    });
});



app.post('/editarUsuario', (req, res) => {
    const nombreActual = req.body.nombreActual;
    const nuevoNombre = req.body.nuevoNombre;   

    con.query('UPDATE usuario SET nombre = ? WHERE nombre = ?', [nuevoNombre, nombreActual], (err, resultado, fields) => {
        if (err) {
            console.error('Error al editar el usuario:', err);
            return res.status(500).send("Error al editar el usuario");
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).send("Usuario no encontrado con ese nombre");
        }
        return res.send(`Usuario '${nombreActual}' actualizado correctamente a: '${nuevoNombre}'`);
    });
});