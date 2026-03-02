const userModel = require('../models/user.model');

async function userRegisterController(req, res) {
    const { name, email, password } = req.body;

    const isExist = await userModel.findOne({ email: email });

    if (isExist) {
        return res.status(422).json({ message: 'User already exists', status: 'failed' });
    }

    const user = await userModel.create({ name, email, password });

    if (user) {
        return res.status(201).json({ message: 'User created successfully', status: 'success' });
    } else {
        return res.status(500).json({ message: 'Failed to create user', status: 'failed' });
    }
}

module.exports = {
    userRegisterController
}
