
// ===============================
// EXAMEN PRACTICO II - PARCIAL 2
// Programación Web - Ciclo 02 2025
// ===============================
// Estudiante: 00040224
// Repositorio: Parcial2_PW_SEC02_C2_2025_00040224
// ===============================

import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Datos simulados (pueden generarse en json-generator.com)
const cuentas = [
  { id: 1, name: "Carlos Pérez", gender: "male", balance: 1500, isActive: true },
  { id: 2, name: "Ana López", gender: "female", balance: 2000, isActive: true },
  { id: 3, name: "José Martínez", gender: "male", balance: 1200, isActive: false },
  { id: 4, name: "María Gómez", gender: "female", balance: 3000, isActive: true },
  { id: 5, name: "Pedro Sánchez", gender: "male", balance: 500, isActive: true },
  { id: 6, name: "Laura Torres", gender: "female", balance: 2700, isActive: false },
  { id: 7, name: "Diego Cruz", gender: "male", balance: 800, isActive: true }
];

// ==========================================
// 1️⃣ GET /cuentas
//    Devuelve todas las cuentas o búsqueda por queryParam
// ==========================================
app.get("/cuentas", (req, res) => {
  const { queryParam } = req.query;

  // Si hay parámetro de búsqueda
  if (queryParam) {
    const query = queryParam.toLowerCase();
    const results = cuentas.filter(
      c =>
        c.id.toString() === query ||
        c.name.toLowerCase().includes(query) ||
        c.gender.toLowerCase() === query
    );

    if (results.length === 0) {
      return res.json({ finded: false, data: [] });
    }

    if (results.length === 1) {
      return res.json({ finded: true, account: results[0] });
    }

    return res.json({ finded: true, data: results });
  }

  // Si no hay queryParam, devolver todas
  res.json({
    count: cuentas.length,
    data: cuentas
  });
});

// ==========================================
// 2️⃣ GET /cuentas/:id
//    Devuelve una cuenta específica por ID
// ==========================================
app.get("/cuentas/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const account = cuentas.find(c => c.id === id);

  if (account) {
    res.json({ finded: true, account });
  } else {
    res.json({ finded: false, account: null });
  }
});

// ==========================================
// 3️⃣ GET /cuentasBalance
//    Devuelve la suma total de balances activos
// ==========================================
app.get("/cuentasBalance", (req, res) => {
  const activeAccounts = cuentas.filter(c => c.isActive);
  if (activeAccounts.length === 0) {
    return res.json({ status: false, accountBalance: 0 });
  }

  const total = activeAccounts.reduce((sum, acc) => sum + acc.balance, 0);
  res.json({ status: true, accountBalance: total });
});

// ==========================================
// Servidor corriendo en puerto 3130
// ==========================================
const PORT = 3130;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
