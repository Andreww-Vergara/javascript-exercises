// Checks whether a positive integer is a palindrome by reversing its digits
// with arithmetic (no strings).
function isPalindrome(number) {
  let rest = number;
  let reversed = 0;
  while (rest > 0) {
    const lastDigit = rest % 10;
    reversed = reversed * 10 + lastDigit; // add the last digit at the front
    rest = (rest - lastDigit) / 10;       // remove the last digit
  }
  return number === reversed;
}

for (const n of [121, 1234, 9009]) {
  console.log(n, isPalindrome(n) ? "is a palindrome" : "is not a palindrome");
}
