class Solution {
    public int minSubsets(int[] arr) {
        Map<Integer, Integer> freq = new HashMap<>();
        int maxFreq = 0;
        for (int num : arr) {
            int count = freq.getOrDefault(num, 0) + 1;
            freq.put(num, count);
            if (count > maxFreq) {
                maxFreq = count;
            }
        }
        return maxFreq;
    }
}