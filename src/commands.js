
const store = require('./store');
const KEYS = require('./constant')

// es -> expiry seconds
function SET(key, value, es) {
  let expiry = null;

  if (es) {
    // we are adding the current time + how much time we want to keep
    // so that we can get the actual time it is going to be expired
    expiry = Date.now() + es * 1000;
  }

  // default the expiration of the key will be NULL;
  store.set(key, { value, expiry });

  // if key is stored successful -> OK
  return "OK";
}

function GET(key) {

  // if the key is present in the store simple send the key
  if (store.has(key) && isExpired(key) == 0) {
    return store.get(key).value;
  }
  // if not present send NIL
  return "NIL";
}

function DEL(key) {
  // if the key present simply delete the key
  const isDeleted = store.delete(key);

  // if deleted -> 1
  // else -> 0
  return isDeleted ? 1 : 0;
}

/**
 * 1 -> Expired
 * 0 -> Not Expired.
 */
function isExpired(key) {
  const data = store.get(key);

  // if we cannot find the data it means either it is not stored or expired.
  if (data == null) {
    return 1;
  }

  if (data.expiry == null) {
    return 0;
  }

  if (data && Date.now() > data.expiry) {
    // By checking only when the user requests saves resources.
    // Instead of using any time based jobs.
    store.delete(key);

    return 1;
  }

  return 0;
}

function TTL(key) {
  // return -1 if the key is not present in the store
  if (!store.has(key)) {
    return -1;
  }

  // return -2 if the key is already expired
  if (isExpired(key) == 1) {
    return -2;
  }

  // we are storing the time it will be expired.
  // it means by subtracting the key time - current time we can get the remaining time
  // by dividing the time / 1000 we can convert into seconds.
  const data = store.get(key);
  if (data.expiry == null) {
    return -1;
  }
  const remaining = data.expiry - Date.now();
  const timeInSeconds = Math.ceil(remaining / 1000);

  return timeInSeconds;
}

// Increments the number stored at key by one.
// If key doesn't exist, set it to 0 then increment it.


function INCR(key) {
  let data = store.get(key);

  let value = data ? data.value : 0;

    // checks whether the value is a number.
  if (isNaN(value)) {
    console.log("Not a Number!");
  }

  value = Number(value) + 1;

  SET(key, value);

  return value;
}

function DECR(key) {
  let data = store.get(key);

  if (!data) {
    console.log("Key does not exist!");
    return;
  }

  let value = data ? data.value : 0;

  if (isNaN(value)) {
    console.log("Not a Number!");
  }

  value = Number(value) - 1;

  SET(key, value);

  return value;
}

function flushAll() {
    store.clear();
    return "OK";
}

// show ALL KEYS
function showAllKeys() {
    console.log(KEYS);
}

module.exports = { 
  SET, GET, DEL, isExpired, TTL, INCR, DECR, flushAll, showAllKeys
 };