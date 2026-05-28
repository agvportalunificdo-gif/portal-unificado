import express from "express";
import usuariosRoutes from "./modules/usuarios/usuarios.routes";

const app = express();

app.use(express.json());

app.use("/usuarios", usuariosRoutes);

export default app;