
import { client } from '../db.js';
const saltRounds = 10;

export const saveIncident = async(req, res, next) => {
    console.log(req.body)
    const payload = req.body;
    const { title, description, severity, dateOfIncident, uploadedBy } = payload;
    try {

        const query = {
            text: 'INSERT INTO incidents(title, description, severity, dateOfIncident, uploadedBy) VALUES($1, $2, $3, $4, $5)',
            values: [title, description, severity, dateOfIncident, uploadedBy],
        }
        const response = await client.query(query);
        console.log(response)
        res.status(201).json({ message: "Incident Reported successfully"})
    } catch(e) {
        res.status(500).json({ message: "There was an issue while reporting the incident. Please try again later"});
    }
}

export const getUserIncidents = async (req, res, next) => {
    const { email } = req.body;
    try {
        const query = {
            text: 'SELECT * FROM incidents WHERE uploadedBy = $1',
            values: [email],
        }
        const response = await client.query(query);
        console.log(response.rows[0]);
        const incidents = response.rows;
        res.status(200).json(incidents);
    } catch(err) {
        console.log(err);
        res.status(500).json({ message: "There was an issue fetching incidents. Please try again later"});
    }

}
export const getAllIncidents = async (req, res, next) => {
    try {
        const query = {
            text: 'SELECT * FROM incidents',
        }
        const response = await client.query(query);
        console.log(response.rows[0]);
        const incidents = response.rows;
        res.status(200).json(incidents);
    } catch(err) {
        console.log(err);
        res.status(500).json({ message: "There was an issue fetching incidents. Please try again later"});
    }

}
export const getIncidentReports = async (req, res, next) => {
    try {
        const query = {
            text: 'SELECT severity, COUNT(severity) FROM incidents GROUP BY severity;',
        }
        const response = await client.query(query);
        console.log(response.rows[0]);
        const incidents = response.rows;
        res.status(200).json(incidents);
    } catch(err) {
        console.log(err);
        res.status(500).json({ message: "There was an issue fetching incidents. Please try again later"});
    }

}