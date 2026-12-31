class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let left = 0;
        let right = 1;
        let maxSum = 0;

        while (right < prices.length){

            if(prices[right] > prices[left]){
            let profit = prices[right] - prices[left];
            maxSum = Math.max(maxSum, profit);
            } else {
               left = right;
            }
            right++;
        }
        return maxSum;
    }
}
