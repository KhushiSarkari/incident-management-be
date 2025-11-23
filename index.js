import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken'
import multer from 'multer';
import { connectToDB } from './src/db.js';
import { loginUser, registerUser } from './src/controllers/user.js';
import { getAllIncidents, getIncidentReports, saveIncident } from './src/controllers/incidents.js';

const app = express();
app.use(express.json());
app.use(cors());

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, '/tmp/uploads')
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname)
    }
});
  
const upload = multer({ storage: storage });
  
app.post('/register', registerUser);

app.post('/login', loginUser);

app.use('/incidents', (req, res, next) => {
    const authHeader = req.headers.authorization
    if(authHeader) {
        const token = authHeader.split(' ')[1];
        try {
            var decoded = jwt.verify(token, 'secret');
            next();
        } catch(err) {
            res.status(403).json({message: 'Access deined'});
        }
    } else {
        res.status(401).json({ message: 'Unauthenticated'})
    }
})

app.get('/incidents/all', getAllIncidents);
app.get('/incidents/report', getIncidentReports);

app.post('/incidents/add', upload.array('attachments', 5), saveIncident);

app.listen(3000, () => {
    connectToDB();
    console.log('Listening on port 3000');
})