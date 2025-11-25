const { error } = require('console');
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

const FILE = "recipes.json";

app.get('/api/recipes', (req, res) => {
    const recipes = JSON.parse(fs.readFileSync(FILE));
    res.json(recipes);
});

app.post('/api/recipes', (req, res) => {
    const { title, ingredients, instuctions} = req.body;

    if(!title || !ingredients || !instuctions) {
        return res.status(400).json({error: 'oomb myree correct nokk'});
    }
    const recipes = JSON.parse(fs.readFileSync(FILE));
    const newRecipe = {
        id: Date.now(),
        title,
        ingredients,
        instuctions,
        difficulty: "medium"
    };
    recipes.push(newRecipe);
    fs.writeFileSync(FILE, JSON.stringify(recipes, null, 2));
    res.status(201).json(newRecipe);
});

app.listen(PORT, () => console.log(`Server running on PORT ${PORT}`));

