import express from "express";
import productRoutes from "./routes/products.js";
const app = express();

const PORT = 3001;
app.use(express.json());


app.get("/", (req, res) => {
    res.send('welcome to the home route');
});


app.use("/api/products", productRoutes);

app.use((req, res) => {
    res.status(404).send('not found');
});

app.listen(PORT, () => {
    console.log(`Listening on port number ${PORT}`);

});


