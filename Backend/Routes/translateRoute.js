const express = require("express");
const { spawn } = require("child_process");
const path = require("path");

const router = express.Router();

router.post("/", (req, res) => {
  try {
    const pythonPath = path.join(__dirname, "..", "translate.py");

    const python = spawn("python", [pythonPath]);

    python.stdin.write(
      JSON.stringify({
        text: req.body.text,
        target: req.body.target || "hi",
      })
    );
    python.stdin.end();

    let result = "";
    let error = "";

    python.stdout.on("data", (data) => {
      result += data.toString();
    });

    python.stderr.on("data", (data) => {
      error += data.toString();
    });

    python.on("close", () => {
      if (error) {
        console.error("Python error:", error);
        return res.status(500).json({
          error: "Translation failed on server",
        });
      }

      try {
        res.json(JSON.parse(result));
      } catch (e) {
        console.error("JSON parse error:", e, result);
        res.status(500).json({
          error: "Invalid response from Python",
        });
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server crashed" });
  }
});

module.exports = router;
