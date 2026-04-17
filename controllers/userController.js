exports.getProfile = (req, res) => {
    res.json({ id: "1", name: "John Doe", email: "john@student.ac.id" });
};

exports.updateProfile = (req, res) => {
    res.json({ message: "Profile updated successfully" });
};
