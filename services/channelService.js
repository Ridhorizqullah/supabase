const prisma = require("../lib/prisma");

exports.getChannels = async (communityId) => {
    return await prisma.channel.findMany({
        where: { communityId }
    });
};

exports.createChannel = async (channelData) => {
    return await prisma.channel.create({
        data: channelData
    });
};
