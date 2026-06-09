const router = require('express').Router();
const { userRouter, postRouter, notifRouter } = require('./factory');

router.use('/auth',          userRouter);
router.use('/users',         userRouter);
router.use('/posts',         postRouter);
router.use('/notifications', notifRouter);

module.exports = router;
