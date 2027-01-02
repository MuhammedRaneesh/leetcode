/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
   let number = [...new Set(s)]
   .filter((num)=> !isNaN(Number(num)))
   .sort((a,b)=> b - a)
    
    return number.length >= 2 ? Number(number[1]) : -1
};