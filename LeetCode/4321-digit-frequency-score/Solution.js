/**
 * @param {number} n
 * @return {number}
 */
var digitFrequencyScore = function(n) {
    let freq = Array(10).fill(0);

    while (n > 0) {
        let digit = n % 10;
        freq[digit]++;
        n = Math.floor(n / 10);
    }

    let score = 0;

    for (let i = 0; i < 10; i++) {
        score += i * freq[i];
    }

    return score;
};