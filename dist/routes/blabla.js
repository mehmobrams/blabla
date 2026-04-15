"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const crypto_1 = require("crypto");
const router = (0, express_1.Router)();
const store = [];
router.get("/", (_req, res) => {
    res.json(store);
});
router.get("/:id", (req, res) => {
    const item = store.find((b) => b.id === req.params.id);
    if (!item) {
        res.status(404).json({ error: "Not found" });
        return;
    }
    res.json(item);
});
router.post("/", (req, res) => {
    const { title, content } = req.body;
    if (!title || !content) {
        res.status(400).json({ error: "title and content are required" });
        return;
    }
    const newItem = {
        id: (0, crypto_1.randomUUID)(),
        title,
        content,
        createdAt: new Date().toISOString(),
    };
    store.push(newItem);
    res.status(201).json(newItem);
});
exports.default = router;
