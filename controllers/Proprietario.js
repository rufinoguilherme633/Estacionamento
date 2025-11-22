const express = require("express");
const Proprieatio = require("../models/Proprietario");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const proprietarios =await Proprieatio.find();
    res.status(200).json(proprietarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { nome, cpf, veiculo } = req.body;
    const newProprietario =await Proprieatio.create({ nome, cpf, veiculo });
    res.status(200).json({ message: "cadastrado com sucesso" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const proprietario =await Proprieatio.findById(req.params.id);
    res.status(200).json(proprietario);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    await Proprieatio.findByIdAndDelete(req.params.id);
    res.status(200).json({"message":"excluido com sucesso"});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.put("/:id", async (req, res) => {
  try {
      const { nome, cpf, veiculo } = req.body;
    const proprietario =await Proprieatio.findByIdAndUpdate(req.params.id,{ nome, cpf, veiculo });
    res.status(200).json({ message: "atualizado com sucesso" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
