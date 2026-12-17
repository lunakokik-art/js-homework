function func(a) {
  let currentSum = a;

  function next(b) {
    currentSum += b;
    return next;
  }
  
  next.valueOf = function () {
    return currentSum;
  };

  next.toString = function () {
    return currentSum;
  };

  return next;
}

console.log(+func(2)(3)(5));        
console.log(func(2)(3)(5) + 0);     
console.log(String(func(2)(3)(5)));