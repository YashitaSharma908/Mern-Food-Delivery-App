const mongoose = require('mongoose');

const mongouri = 'mongodb+srv://gofood:gofood@cluster0.a4leh1t.mongodb.net/gofoodmern?retryWrites=true&w=majority&appName=Cluster0';

/*const mongodb = async () => {
    try {
        await mongoose.connect(mongouri);
        console.log("DB connected");
        const fetched_data = await mongoose.connection.db.collection("food_item");
        fetched_data.find({}).toArray(function(err,data){
            if(err) console.log(err);
            else{
                global.food_items=data;
                console.log(global.food_items)
            }
        })
       // console.log(fetched_data);
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1); // exit the app if DB fails to connect
    }
};*/
const mongodb = async () => {
    try {
        await mongoose.connect(mongouri);
        console.log("DB connected");

        const foodItemsCollection = mongoose.connection.db.collection("food_item");
        const foodCategoryCollection = mongoose.connection.db.collection("food_category");

        // Use await instead of nested callbacks
        const data = await foodItemsCollection.find({}).toArray();
        const catData = await foodCategoryCollection.find({}).toArray();

        global.food_items = data;
        global.food_category = catData;

        console.log("Food Items and Categories Loaded");

    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
};



module.exports = mongodb;

