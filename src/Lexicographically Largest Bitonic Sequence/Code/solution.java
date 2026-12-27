class Solution {
    public int[] bitonicArray(int n, int l, int r) {
        if (n > 2L * (r - l) + 1) return new int[]{-1};
        int maxRight = r - l;
        int left, right;
        if (n - 2 <= maxRight) {
            left = 1;
            right = n - 2;
        } else {
            right = maxRight;
            left = n - 1 - right;
        }
        int[] res = new int[n];
        int start = r - left;
        for (int i = 0; i <= left; i++) res[i] = start + i;
        for (int i = 1; i <= right; i++) res[left + i] = r - i;
        return res;
    }
}