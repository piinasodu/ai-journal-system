import db from "../db/database.js";
import db from "../db/database.js";
import { analyzeJournal } from "../services/llmService.js";

export const getInsights = (req, res) => {
  const { userId } = req.params;

  const totalQuery = `
    SELECT COUNT(*) as totalEntries
    FROM journals
    WHERE userId = ?
  `;

  const ambienceQuery = `
    SELECT ambience, COUNT(*) as count
    FROM journals
    WHERE userId = ?
    GROUP BY ambience
    ORDER BY count DESC
    LIMIT 1
  `;

  const emotionQuery = `
    SELECT emotion, COUNT(*) as count
    FROM analysis
    JOIN journals ON journals.id = analysis.journalId
    WHERE journals.userId = ?
    GROUP BY emotion
    ORDER BY count DESC
    LIMIT 1
  `;

  const keywordQuery = `
    SELECT keywords
    FROM analysis
    JOIN journals ON journals.id = analysis.journalId
    WHERE journals.userId = ?
    ORDER BY analysis.createdAt DESC
    LIMIT 5
  `;

  db.get(totalQuery, [userId], (err, totalRow) => {
    if (err) return res.status(500).json({ error: "DB error" });

    db.get(ambienceQuery, [userId], (err, ambienceRow) => {

      db.get(emotionQuery, [userId], (err, emotionRow) => {

        db.all(keywordQuery, [userId], (err, keywordRows) => {

          let keywords = [];

          keywordRows.forEach(row => {
            keywords = keywords.concat(JSON.parse(row.keywords));
          });

          keywords = [...new Set(keywords)].slice(0, 5);

          res.json({
            totalEntries: totalRow.totalEntries,
            topEmotion: emotionRow?.emotion || null,
            mostUsedAmbience: ambienceRow?.ambience || null,
            recentKeywords: keywords
          });

        });

      });

    });
  });
};

/* GET /api/journal/:userId */
export const getEntries = (req, res) => {
  const { userId } = req.params;

  const query = `
    SELECT * FROM journals
    WHERE userId = ?
    ORDER BY createdAt DESC
  `;

  db.all(query, [userId], (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch entries" });
    }

    res.json(rows);
  });
};

/* POST /api/journal */
export const createEntry = (req, res) => {
  const { userId, ambience, text } = req.body;

  if (!userId || !text) {
    return res.status(400).json({ error: "userId and text are required" });
  }

  const query = `
    INSERT INTO journals (userId, ambience, text)
    VALUES (?, ?, ?)
  `;

  db.run(query, [userId, ambience, text], function (err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to save journal" });
    }

    res.json({
      message: "Journal entry created",
      journalId: this.lastID,
    });
  });
};

export const analyzeEntry = async (req, res) => {
  try {
    const { journalId, text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "text is required" });
    }

    /* Check if analysis already exists (cache) */

    if (journalId) {
      const checkQuery = `
        SELECT * FROM analysis
        WHERE journalId = ?
      `;

      db.get(checkQuery, [journalId], async (err, row) => {
        if (err) {
          return res.status(500).json({ error: "Database error" });
        }

        if (row) {
          return res.json({
            emotion: row.emotion,
            keywords: JSON.parse(row.keywords),
            summary: row.summary,
            cached: true
          });
        }

        const result = await analyzeJournal(text);

        /* store analysis */

        const insertQuery = `
          INSERT INTO analysis (journalId, emotion, keywords, summary)
          VALUES (?, ?, ?, ?)
        `;

        db.run(
          insertQuery,
          [
            journalId,
            result.emotion,
            JSON.stringify(result.keywords),
            result.summary
          ]
        );

        res.json(result);
      });

    } else {

      /* if no journalId provided */

      const result = await analyzeJournal(text);

      res.json(result);
    }

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Analysis failed" });
  }
};

exports.createEntry = (req, res) => {
  res.json({ message: "Create journal endpoint" });
};

exports.getEntries = (req, res) => {
  res.json({ message: "Get entries endpoint" });
};

exports.analyzeEntry = (req, res) => {
  res.json({ message: "Analyze endpoint" });
};

exports.getInsights = (req, res) => {
  res.json({ message: "Insights endpoint" });
};