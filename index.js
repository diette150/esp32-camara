import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let data = { temp: 0, hum: 0, ciclo: "FRIO", tiempo: 0};

app.post("/update", (req, res)=>{
    data = req.body;
    console.log("Datos recibidos:", data);
    res.sendStatus(200);
});

app.get("/data", (req, res)=>{
    res.json(data);
});

app.listen(PORT, ()=>{
    console.log(`Servidor corriendo en puerto ${PORT}`);
});