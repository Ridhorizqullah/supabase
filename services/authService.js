// Mock service for StudyCord Auth
exports.registerUser = async (userData) => {
    // Logic for registration with Supabase Auth or DB
    return { id: "1", email: userData.email, name: userData.name };
};

exports.loginUser = async (credentials) => {
    // Logic for login
    return { token: "fake-jwt-token", user: { id: "1", email: credentials.email } };
};
