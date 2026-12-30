class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
       
        if(s.length !== t.length){
            return false;
        }

        let stringS = new Map();
        let stringT = new Map();

        for( let i = 0; i < s.length; i++){
            if(stringS.has(s[i])){
                stringS.set(s[i], stringS.get(s[i]) + 1)
            } else {
                stringS.set(s[i], 1)
            }
        }

        for( let i = 0; i < t.length; i++){
            if(stringT.has(t[i])){
                stringT.set(t[i], stringT.get(t[i]) + 1)
            } else {
                stringT.set(t[i],1)
            }
        }

        for(let [key,value] of stringS){
            if(stringT.get(key) !== value){
                return false;
            }
        }

        return true;        
    }
}
