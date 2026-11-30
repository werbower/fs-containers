const redis = require('redis')
const { REDIS_URL } = require('../util/config')

let set
let get

let add
const addKey = 'added_todos'


if (!REDIS_URL) {
  const redisIsDisabled = () => {
    console.log('No REDIS_URL set, Redis is disabled')
    return null
  }
  set = redisIsDisabled
  get = redisIsDisabled
} else {
  let client = redis.createClient({
    url: REDIS_URL
  })

  client.on('error', (err) => console.log('Redis Client Error', err))
  
  client.connect().then(() => {
    console.log('Connected to Redis')
  })
    
  get = (...args) => client.get(...args)
  set = (...args) => client.set(...args)

  add = (key)=> {
  redis.get(key).then(val => {
    console.log(key, val)
    redis.set(key, +(val||0)+1)
  })
}
}

module.exports = {
  keys: {addKey},
  get,
  set,
  add,
}
