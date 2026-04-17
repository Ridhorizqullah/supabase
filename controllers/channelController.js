exports.getAllChannels = (req, res) => {
    res.json([
        { id: "1", name: "general", type: "text" },
        { id: "2", name: "voice-study", type: "voice" }
    ]);
};

exports.createChannel = (req, res) => {
    res.status(201).json({ message: "Channel created", data: req.body });
};
