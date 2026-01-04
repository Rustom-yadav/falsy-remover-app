function bouncer(arr) {
  let result = [];
  for(let element of arr) {
    if (element) {
      result.push(element);
    }
  }
  return result;
}

console.log(bouncer([false, null, "hello", undefined, 0, "", NaN, true]));
console.log(bouncer([false, "a", null, "b", undefined, 0, "", NaN, true]));
console.log(bouncer([false, "c", null, 1, undefined, 0, "", NaN, true]));
console.log(bouncer([false, null, "d", undefined, 0, "", -1, true]));
console.log(bouncer([false, null, -3, undefined, 0, "", ``, true]));
console.log(bouncer([false, null, "!", undefined, 0, "", "$", true]));

