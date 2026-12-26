//express
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors')
const dotenv = require('dotenv').config();
const app = express();
app.use(express.json())
app.use(cors())

//let todos = [];
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("db connected")
    })
    .catch((err) => {
        console.log(err)
    })
const todoschema = new mongoose.Schema({
    title: {
        required: true,
        type: String
    },
    description: String
})
const todomodel = mongoose.model('Todo', todoschema)

app.post('/todos', async (req, res) => {
    const { title, description } = req.body;
    try {
        const newtodo = new todomodel({
            title, description
        })
        await newtodo.save();
        res.status(201).json(newtodo);
    }
    catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message });
    }
    ///const newTodo = {
    ///   id: todos.length + 1,
    ///    title,
    ///    description
    ///};
    ///todos.push(newTodo);
    ///console.log(todos);

})
app.get('/todos', async (req, res) => {
    try {
        const todos = await todomodel.find();
        res.json(todos);
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message });
    }

})
// UPDATE TODO
app.put('/todos/:id', async (req, res) => {

    try {
        const { id } = req.params;

        const { title, description } = req.body;

        const updatedTodo = await todomodel.findByIdAndUpdate(
            id,
            { title, description },
            { new: true, runValidators: true }
        );

        if (!updatedTodo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.status(200).json(updatedTodo);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }

});
// DELETE TODO
app.delete('/todos/:id', async (req, res) => {

    try {
        const { id } = req.params;

        const deletedTodo = await todomodel.findByIdAndDelete(id);

        if (!deletedTodo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.status(200).json({
            message: "Todo deleted successfully",
            data: deletedTodo
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }

});
const port = process.env.PORT || 8000;
app.listen(port, () => {
    console.log("running" + port);
})