// src/controllers/incidentController.ts
import { Request, Response } from 'express';
import { parseCSV } from '../utils/csvParser';
import { analyzeTextNLP } from '../services/comprehendService';
import { insertIncident } from '../services/incidentService';
import { calculateSeverity } from '../services/severityScorer';

export const handleUpload = async (req: Request, res: Response): Promise<void> => {
    try {
        if (!req.file) {
            res.status(400).json({ error: 'CSV file required' });
            return;
        }

        const csvPath = req.file.path;
        const rows = await parseCSV(csvPath);

        const enrichedData = [];

        for (const row of rows) {
            const description = row.description;
            const nlp = await analyzeTextNLP(description);
            const severity = calculateSeverity(description);

            const newRow = {
                ...row,
                sentiment: nlp.sentiment,
                key_phrases: nlp.keyPhrases,
                entities: nlp.entities,
                severity: severity
            };

            await insertIncident(newRow); // Save to DB
            enrichedData.push(newRow);
        }

        console.log('Enriched NLP Data:', enrichedData.slice(0, 3));


        // TODO: Insert into DB
        res.status(200).json({
            message: 'CSV processed and stored in DB',
            total: enrichedData.length,
            sample: enrichedData.slice(0, 3)
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error processing CSV' });
    }
};
