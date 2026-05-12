import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
 const [user, setUser] = useState(null);
 const [loading, setLoading] = useState(true);

 useEffect(() => {
 // Check localStorage for logged in user
 const storedUser = localStorage.getItem('brew_haven_user');
 if (storedUser) {
 setUser(JSON.parse(storedUser));
 }
 setLoading(false);
 }, []);

 const login = async (email, password) => {
 // Simulate API call
 return new Promise((resolve, reject) => {
 setTimeout(() => {
 if (email && password) {
 const userData = { id: 'u1', name: email.split('@')[0], email };
 setUser(userData);
 localStorage.setItem('brew_haven_user', JSON.stringify(userData));
 resolve(userData);
 } else {
 reject(new Error('Invalid credentials'));
 }
 }, 800);
 });
 };

 const signup = async (name, email, password) => {
 // Simulate API call
 return new Promise((resolve, reject) => {
 setTimeout(() => {
 if (name && email && password) {
 const userData = { id: Date.now().toString(), name, email };
 setUser(userData);
 localStorage.setItem('brew_haven_user', JSON.stringify(userData));
 resolve(userData);
 } else {
 reject(new Error('Invalid details'));
 }
 }, 800);
 });
 };

 const logout = () => {
 setUser(null);
 localStorage.removeItem('brew_haven_user');
 };

 return (
 <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
 {children}
 </AuthContext.Provider>
 );
};
