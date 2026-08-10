const express = require("express");
const cors = require("cors");
require("dotenv").config();

const lessonsRoute = require("./routes/lessons");
const topicsRoute = require("./routes/topics");
const userProgressRoute = require("./routes/userprogress");
const usersRoute = require("./routes/users");
const notesRoute = require("./routes/notes");


const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("KPSS API Çalışıyor 🚀");
});

app.use("/lessons", lessonsRoute);
app.use("/topics", topicsRoute);
app.use("/userprogress", userProgressRoute);
app.use("/users", usersRoute);
app.use("/notes", notesRoute);



app.listen(process.env.PORT, () => {
    console.log(`Server çalışıyor: http://localhost:${process.env.PORT}`);
});