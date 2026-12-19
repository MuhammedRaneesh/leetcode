/**
 * @param {string} val
 * @return {Object}
 */
var expect = function(val) {
    return {
        toBe : (parm)=>{
            if(parm === val){
                return true
            }else{
                throw Error("Not Equal")
            }
        },
        notToBe : (parm)=> {
            if(parm !== val){
                return  true
            }else {
                throw Error("Equal")
            }
        }
    }
};

/**
 * expect(5).toBe(5); // true
 * expect(5).notToBe(5); // throws "Equal"
 */