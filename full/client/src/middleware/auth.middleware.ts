export const authMiddleware = () => {
    const token = localStorage.getItem('token');
    if (!token) {
        throw new Error('Unauthorized');
    }
    return token;
};