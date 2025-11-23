import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { client } from '../db.js';
const saltRounds = 10;

export const registerUser = async(req, res, next) => {
    console.log(req.body)
    const payload = req.body;
    const { email, password, firstName, lastName, role } = payload;
    try {
        const query = {
            text: 'SELECT * FROM users WHERE email = $1',
            values: [email],
        }
        
        const user = await client.query(query);
        console.log(user);

        if(!user || !user.rows[0]) {
            bcrypt.hash(password, saltRounds, async function(err, hash) {
                const query = {
                    text: 'INSERT INTO users(email, password, firstName, lastName, role) VALUES($1, $2, $3, $4, $5)',
                    values: [email, hash, firstName, lastName, role],
                }
                const response = await client.query(query);
                console.log(response)
            });
            res.status(201).json({ message: "Success"})
        }
    } catch(e) {
        res.status(500).json({ message: "There was an issue while registering. Please try again later"})
    }
}

export const loginUser = async (req, res, next) => {
    const { email, password } = req.body;
    try {
        const query = {
            text: 'SELECT * FROM users WHERE email = $1',
            values: [email],
        }
        const response = await client.query(query);
        console.log(response.rows[0]);
        const user = response.rows[0];

        const match = await bcrypt.compare(password, user.password);
    
        if(match) {
            const token = jwt.sign({
                data: email
            }, 'secret', { expiresIn: 60 * 60 });
            res.status(200).json({ message: "Logged in", token, firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role });
              
        } else {
            res.status(400).json({ message: 'Incorrect password'});
        }
    } catch(err) {
        console.log(err);
        res.status(500).json({ message: "There was an issue while logging in. Please try again later"});
    }

}