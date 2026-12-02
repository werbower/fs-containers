const redis = require('../redis')
const express = require('express');
const { Todo } = require('../mongo')
const router = express.Router();

/* GET todos listing. */
router.get('/', async (_, res) => {
  const todos = await Todo.find({})
  res.send(todos);
});

/* POST todo to listing. */
router.post('/', async (req, res) => {
  const todo = await Todo.create({
    text: req.body.text,
    done: false
  })
  redis.add(redis.keys.addKey)
  res.send(todo);
});

const singleRouter = express.Router();

const findByIdMiddleware = async (req, res, next) => {
  const { id } = req.params
  try {
    req.todo = await Todo.findById(id)
  } catch  {
    if (!req.todo) return res.sendStatus(404)
  }
  next()
}

/* DELETE todo. */
singleRouter.delete('/', async (req, res) => {
  await Todo.deleteOne({_id: req.todo._id})
  res.sendStatus(200);
});

/* GET todo. */
singleRouter.get('/', async (req, res) => {
  if (req.todo) {
    res.send(req.todo)

    
  }
  // res.sendStatus(405); // Implement this
});

/* PUT todo. */
singleRouter.put('/', async (req, res) => {
  if (req.todo) {
    res.send( await Todo.findOneAndUpdate({_id: req.todo._id}, {
      text: req.body.text,
      done: req.body.done,
    }, {new: true}))
  }
  // res.sendStatus(405); // Implement this
});

router.use('/:id', findByIdMiddleware, singleRouter)


module.exports = router;
