const express = require("express");
const redis = require("./commands");

const app = express();
const PORT = 3000;

redis.SET("name", "sai", 5);
console.log(redis.GET("name"));

// checking expiration
setTimeout(() => {
    console.log("checking expiration: ", redis.GET("name"));
}, 6000);

redis.SET("count", 1);
redis.INCR("count");

console.log("Checking count INCR: ", redis.GET("count"));

redis.SET("count", 1);
redis.DECR("count");

console.log("Checking count DECR: ", redis.GET("count"));

redis.DEL("count");
redis.DECR("count");
// checking DECR without having actual vale it should throw error
console.log(redis.GET("count"));


console.log("Flushing all data: ", redis.flushAll());
console.log("Checking all keys: ");
redis.showAllKeys();

app.listen(PORT, () => {
  console.log("server running!");
});
