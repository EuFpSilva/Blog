    const express = require('express')
    const router = express.Router()
    const mongoose = require('mongoose')
    require("../models/Categoria")
    const Categoria = mongoose.model("categorias")

    router.get('/', (req, res) => {
        res.render("admin/index")
    })

    router.get('/categorias', (req,res) => {
        Categoria.find().sort({date: 'desc'}).lean().then((categorias) => {
            res.render('admin/categorias', {categorias })
        }).catch((err) => {
            req.flash('error_msg', 'Houve um erro ao listar as categorias')
            res.redirect('admin')
        })
    })

    router.get('/categorias/add', (req,res) => {
        res.render('admin/addcategorias')
    })

    router.post('/categorias/nova', (req,res) => {

        var erros = []
        if(!req.body.nome || req.body.nome == null || req.body.nome == undefined){
            erros.push({texto:'Nome inválido'})
        }
        if(!req.body.slug || req.body.slug == null || req.body.slug == undefined){
            erros.push({texto:'Slug inválido'})
        }
        if(req.body.nome.length < 2){
            erros.push({texto: 'Nome da categoria muito pequeno'})
        }
        if(erros.length > 0){
            res.render('admin/addcategorias', {erros: erros})
        }else{
            const novaCategoria = {
            nome: req.body.nome,
            slug: req.body.slug
        }

            new Categoria(novaCategoria).save().then(() => {
                req.flash('success_msg', 'Categoria criada com sucesso!')
                res.redirect("/admin/categorias")
            }).catch((err) => {
                console.log('Erro ao salvar categoria:', err)
                req.flash('error_msg', 'Houve um erro ao salvar a categoria!')
                res.redirect('/admin')
            })
        }
    })

    // Para listar e exibir no Handlebars --> use .lean()

    router.get('/categorias/edit/:id', (req, res) => {
        Categoria.findOne({_id:req.params.id}).lean().then((categoria) =>{
        req.flash("success_msg", "Categoria editada com sucesso!")
        res.render("admin/editcategorias", {categoria})
    }).catch((err) => {
        req.flash("error_msg", "houve um erro ao renderizar a categoria")
        res.redirect('/admin/categorias')
    })


        // Para criar, editar ou excluir --> nunca use .lean(), porque você precisa do documento Mongoose original.

    router.post('/categorias/edit' , (req, res) => {
        Categoria.findOne({_id: req.body.id}).then((categoria) => {

            categoria.nome = req.body.nome
            categoria.slug = req.body.slug

            categoria.save().then(() => {
                req.flash('success_msg', 'Categoria editada com sucesso!')
                res.redirect('/admin/categorias')
            }).catch((err) => {
                req.flash('error_msg', 'Houve um erro interno ao salvar a edição')
                res.redirect('/admin/categorias')
            })

        }).catch(() => {
            req.flash('error_msg', 'Houve um erro ao editar')
            res.redirect('/admin/categorias')
        })
    })
    
    router.post('/categorias/deletar/:id', (req, res) => {
        Categoria.deleteOne({_id: req.body.id}).then(() => {
            req.flash('success_msg', 'Categoria DELETADA com sucesso!')
            res.redirect('/admin/categorias')
        }).catch((err) => {
            req.flash('error_msg', 'Houve um erro ao deletar a categioria')
            res.redirect('/admin/categorias')
        })
    })

    
    })

    module.exports = router