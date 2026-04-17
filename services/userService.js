const prisma = require("../lib/prisma");

exports.getUserProfile = async (userId) => {
    return await prisma.user.findUnique({
        where: { id: userId },
        include: { university: true }
    });
};

exports.updateUserProfile = async (userId, data) => {
    return await prisma.user.update({
        where: { id: userId },
        data
    });
};
