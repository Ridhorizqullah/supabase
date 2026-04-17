const prisma = require("../lib/prisma");

// Service for StudyCord Auth using Prisma
exports.registerUser = async (userData) => {
    return await prisma.user.create({
        data: {
            email: userData.email,
            fullName: userData.name,
            // Additional fields can be added here
        }
    });
};

exports.loginUser = async (credentials) => {
    const user = await prisma.user.findUnique({
        where: { email: credentials.email }
    });

    if (!user) throw new Error("User not found");

    // Logic for password verification (Mock)
    return { token: "fake-jwt-token", user };
};
