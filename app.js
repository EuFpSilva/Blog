// Modules
const express = require('express')
const handlebars = require('express-handlebars')
const mongoose = require('mongoose')
const bodyParser = require('body-parser')
const app = express()
const admin = require('./routes/admin')
const path = require('path');
const session = require('express-session')
const flash = require('connect-flash')
//configuration
    //session
        app.use((session({      
            secret: "cursodenode",
            resave: true,
            saveUninitialized: true
        })))
        app.use(flash())
    //middleware
        app.use((req, res, next) => {
            res.locals.success_msg = req.flash('success_msg')
            res.locals.error_msg = req.flash('error_msg')
            next()
        })
    //body parse
        app.use(bodyParser.urlencoded({extended: true}))
        app.use(bodyParser.json())
    //handlebars
        app.engine('handlebars', handlebars.engine({defaultLayout: 'main'}))
        app.set('view engine', 'handlebars')
        app.set('views', './views');
    //mongoose
        mongoose.connect('mongodb://localhost/blogapp').then(() => {
            console.log('Conectado ao banco de dados')
        }).catch((err) => {
            console.log('Erro ao se conectar com o banco de dados'+ err)
        })

        
    //public
        app.use(express.static(path.join(__dirname,'public')))
        
//routes
app.use('/admin', admin)

//out
const PORT = 8000
app.listen(8000, () => {
    console.log('Servidor Rodando!!!')
})


