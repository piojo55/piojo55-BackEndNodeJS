import { generateToken } from '../utils/token-generator.js';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../data/data.js';

export async function login(req, res) {
    const { email, password } = req.body ?? {};

    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
        return res.status(400).json({ message: 'El email y la contraseña son obligatorios.' });
    }

    try {
        const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
        const user = credential.user;
        const token = generateToken({ id: user.uid, email: user.email });
        return res.json({ token });
    } catch (error) {
        if (error.code === 'auth/invalid-credential'
            || error.code === 'auth/user-not-found'
            || error.code === 'auth/wrong-password'
            || error.code === 'auth/invalid-email') {
            return res.sendStatus(401);
        }

        console.error('Error autenticando el usuario con Firebase:', error);
        return res.status(500).json({ message: 'No se pudo iniciar sesión.' });
    }
}
