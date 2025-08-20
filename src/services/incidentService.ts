// src/services/incidentService.ts
import pool from '../config/db';

export async function insertIncident(row: any) {
  const query = `
    INSERT INTO incidents
      (incident_id, description, location, reported_by, date, sentiment, key_phrases, entities)
    VALUES
      ($1, $2, $3, $4, $5, $6, $7, $8)
  `;

  const values = [
    row.incident_id,
    row.description,
    row.location,
    row.reported_by,
    row.date,
    row.sentiment,
    row.key_phrases,
    row.entities,
    row.user.id
  ];

  await pool.query(query, values);
}
