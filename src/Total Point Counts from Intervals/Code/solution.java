class Solution {
    public int[] pointCounts(int n, int[][] intervals) {
        int[] res = new int[n];
        for (int[] it : intervals) {
            int l = it[0], r = it[1], c = it[2];
            res[l] += c;
            if (r + 1 < n) res[r + 1] -= c;
        }
        for (int i = 1; i < n; i++) {
            res[i] += res[i - 1];
        }
        return res;
    }
}