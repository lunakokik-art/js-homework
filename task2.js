const str = 'one.two.three.four.five';

function strToObj(string) {
  const keys = string.split('.');
  const result = {};
  let current = result;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    current[key] = {};
    current = current[key];
  }

  return result;
}

console.log(JSON.stringify(strToObj(str), null, 2));
