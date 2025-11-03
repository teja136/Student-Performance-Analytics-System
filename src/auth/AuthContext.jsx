import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'spa_user_v1';

function readUserFromStorage() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}

function writeUserToStorage(user) {
	try {
		if (!user) localStorage.removeItem(STORAGE_KEY);
		else localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
	} catch {
		// ignore
	}
}

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null);

	useEffect(() => {
		setUser(readUserFromStorage());
	}, []);

	useEffect(() => {
		writeUserToStorage(user);
	}, [user]);

	const value = useMemo(() => ({
		user,
		login: async ({ email, password, role }) => {
			// Fake auth: accept two demo users or any non-empty creds
			const isDemo = (
				(email === 'teacher@example.com' && password === 'password123' && role === 'admin') ||
				(email === 'student@example.com' && password === 'password123' && role === 'student')
			);
			if (!email || !password || !role) {
				throw new Error('Please fill all fields.');
			}
			if (!isDemo && password.length < 6) {
				throw new Error('Invalid credentials.');
			}
			const nextUser = { id: crypto.randomUUID(), email, role, name: email.split('@')[0] };
			setUser(nextUser);
			return nextUser;
		},
		logout: () => setUser(null),
	}), [user]);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	const ctx = useContext(AuthContext);
	if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
	return ctx;
}


