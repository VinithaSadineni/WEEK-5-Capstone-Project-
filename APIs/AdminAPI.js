import exp from 'express'
export const adminRoute = exp.Router()

//read all articles(optional)

//block user
adminRoute.post('/blockuser/:userId', async (req, res) => {
    const { userId } = req.params;
    await User.findByIdAndUpdate(userId, { isActive: false })
    res.json({ message: 'User blocked successfully' });
})
// unblock user 
adminRoute.get('/unblockuser/:userId', async (req, res) => {
    const { userId } = req.params;
    await User.findByIdAndUpdate(userId, { isActive: true })
    res.json({ message: 'User unblocked successfully' });
})