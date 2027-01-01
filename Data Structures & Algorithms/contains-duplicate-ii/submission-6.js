class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     * [1,4,5,8]
     */
    containsNearbyDuplicate(nums, k) {
            let map = new Map();

            for (let i = 0; i < nums.length; i++){

                if(map.has(nums[i])) {
                let j = map.get(nums[i]);
                let distance = i - j;

                if(distance <= k){
                    return true;
                }
            }

                map.set(nums[i], i);
            }

            return false;
    }
}
