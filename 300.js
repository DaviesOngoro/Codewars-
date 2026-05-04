1. function spinWords(sentence) {
  return sentence
    .split(" ")
    .map(w => w.length >= 5 ? w.split("").reverse().join("") : w)
    .join(" ");
}

2. function findShort(s) {
  return Math.min(...s.split(" ").map(w => w.length));
}

3. function findUniq(arr) {
  arr.sort((a, b) => a - b);
  return arr[0] === arr[1] ? arr[arr.length - 1] : arr[0];
}

4. function solution(number) {
  if (number < 0) return 0;

  let sum = 0;

  for (let i = 0; i < number; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
      sum += i;
    }
  }

  return sum;
}

5. function tribonacci(signature, n) {
  let res = signature.slice(0, n);

  while (res.length < n) {
    res.push(res.slice(-3).reduce((a, b) => a + b, 0));
  }

  return res;
}

6. function pigIt(str) {
  return str
    .split(" ")
    .map(w =>
      /^[a-zA-Z]+$/.test(w)
        ? w.slice(1) + w[0] + "ay"
        : w
    )
    .join(" ");
}

7. function moveZeros(arr) {
  return [...arr.filter(x => x !== 0), ...arr.filter(x => x === 0)];
}

8. function zero(f) { return f ? f(0) : 0; }
function one(f) { return f ? f(1) : 1; }
function two(f) { return f ? f(2) : 2; }
function three(f) { return f ? f(3) : 3; }
function four(f) { return f ? f(4) : 4; }
function five(f) { return f ? f(5) : 5; }
function six(f) { return f ? f(6) : 6; }
function seven(f) { return f ? f(7) : 7; }
function eight(f) { return f ? f(8) : 8; }
function nine(f) { return f ? f(9) : 9; }

function plus(y) { return x => x + y; }
function minus(y) { return x => x - y; }
function times(y) { return x => x * y; }
function dividedBy(y) { return x => Math.floor(x / y); }

9. function rot13(str) {
  return str.replace(/[a-zA-Z]/g, c =>
    String.fromCharCode(
      c.charCodeAt(0) + (c.toLowerCase() < "n" ? 13 : -13)
    )
  );
}

10. function bouncingBall(h, bounce, window) {
  if (h <= 0 || bounce <= 0 || bounce >= 1 || window >= h) return -1;

  let count = 0;

  while (h > window) {
    count++; // falling
    h *= bounce;
    if (h > window) count++; // rising
  }

  return count;
}

11. function solution(input, markers) {
  return input
    .split("\n")
    .map(line => {
      for (let m of markers) {
        const idx = line.indexOf(m);
        if (idx !== -1) line = line.slice(0, idx);
      }
      return line.trimEnd();
    })
    .join("\n");
}

12. function topThreeWords(text) {
  const words = (text.toLowerCase().match(/[a-z]+'?[a-z]+|[a-z]+/g) || []);

  const freq = {};
  for (let w of words) freq[w] = (freq[w] || 0) + 1;

  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(x => x[0]);
}

13. function sumStrings(a, b) {
  a = a.replace(/^0+/, "");
  b = b.replace(/^0+/, "");

  let i = a.length - 1, j = b.length - 1, carry = 0, res = "";

  while (i >= 0 || j >= 0 || carry) {
    const x = i >= 0 ? +a[i--] : 0;
    const y = j >= 0 ? +b[j--] : 0;

    const sum = x + y + carry;
    res = (sum % 10) + res;
    carry = Math.floor(sum / 10);
  }

  return res.replace(/^0+/, "") || "0";
}

14. function dblLinear(n) {
  let u = [1];
  let i = 0, j = 0;

  while (u.length <= n) {
    const y = 2 * u[i] + 1;
    const z = 3 * u[j] + 1;

    const next = Math.min(y, z);
    u.push(next);

    if (next === y) i++;
    if (next === z) j++;
  }

  return u[n];
}

