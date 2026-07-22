const express = require("express");
const app = express();
const port = 3000;
const db = require("./models");

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
})

db.sequelize.sync().then(() => {
    app.listen(3000, () => {
        console.log("Server is running on port 3000");
    })
})
.catch((err) => {
    console.error("Unable to connect to the database:", err);
})

app.post("/komik", async (req, res) => {
    const data = req.body;
    try {
        const komik = await db.komik.create(data);
        res.send(komik);
    } catch (error) {
        res.send(error);
    }
});


app.get("/komik", async (req, res) => {
    try {
        const komik = await db.komik.findAll();
        res.send(komik);
    } catch (error) {
        res.send(error);
    }
});

app.put('/komik/:id', async (req, res) => {
    const id = req.params.id;
    const data = req.body;  
   
    try {
        const komik = await db.komik.findByPk(id);
        if (!komik) {
            return res.status(404).send({ message: "Komik not found" });
        }

        await komik.update(data);
        res.send({ message: "Komik updated successfully", komik });
    } catch (error) {
        res.status(500).send(error);
    }
});

app.delete('/komik/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const komik = await db.komik.findByPk(id);
        if (!komik) {
            return res.status(404).send({ message: "Komik not found" });
        }

        await komik.destroy();
        res.send({ message: "Komik deleted successfully" });
    } catch (error) {
        res.status(500).send(error);
    }
});