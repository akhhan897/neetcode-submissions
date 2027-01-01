class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     * [0,2,4,4,5,6]
     */
    removeDuplicates(nums) {

        if (nums.length === 0) {
            return 0;
        }

        let k = 1;

        for (let i = 1; i < nums.length; i++){
            if (nums[i] !== nums[i - 1]){
                nums[k] = nums[i];
                k++;
            }
        }
        return k;
    }
}
