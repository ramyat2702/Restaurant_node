const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    taste: {
        type: String,
        enum: ['sweet', 'sour', 'spicy'],
        required: true
    },
    is_drink: {
        type: Boolean,
        default: false
    },
    ingredients: {
        type: [String],
        default: []
    },
    no_sales: {
        type: Number,
        default: 0
    }

})

//now we'll create model using this schema and perform operations on DB such as reading,updating...

const menu = mongoose.model('menu', menuSchema)
module.exports = menu;