class Solution {
    public int countSubarrays(int[] arr, int l, int r) {
        return (int)(count(arr, r) - count(arr, l - 1));
    }
    
    private long count(int[] arr, int x) {
        long res = 0;
        int n = arr.length;
        int i = 0;
        while (i < n) {
            if (arr[i] > x) {
                i++;
                continue;
            }
            int j = i;
            while (j < n && arr[j] <= x) j++;
            long m = j - i;
            res += m * (m + 1) / 2;
            i = j;
        }
        return res;
    }
}