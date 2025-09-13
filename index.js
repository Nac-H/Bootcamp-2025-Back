const express = require ('express');

const app = express();
app.use(express.json());
const port = 3030;
const users  = [
    {
        name: 'John Doe',
        age: 30,
        email: 'john.doe@example.com'
    }
]

app.get('/', (req, res) => {
  res.send('Hello World!')
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

app.get('/users', (req, res) => {
    res.json({ code: "200" ,message: "Se han obtenido los usuarios", data:{users} });
})

app.post('/users', (req, res) => {

    const {name, age, email} = req.body;//Solo este metodo usa body
    const newUser = {name, age, email};
    users.push(newUser);
    res.json({ code: "200" ,message: "Se ha creado el usuario", data:{user: newUser} });
} )

app.delete('/users/:name', (req, res) => {  
    const {name} = req.params
    const user = users.find(user => user.name === name);
    if (!user) {
        return res.status(404).json({ code: "404" ,message: "Usuario no encontrado"});
    }
    return res.json({ code: "210" ,message: "Se ha eliminado el usuario", data:{user} });
} )