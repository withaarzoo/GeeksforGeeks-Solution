class Solution {
    public int minDeques(int[] arr) {
        int n = arr.length;
        if (n == 0) return 0;
        int[][] v = new int[n][2];
        for (int i = 0; i < n; i++) {
            v[i][0] = arr[i];
            v[i][1] = i;
        }
        Arrays.sort(v, (a, b) -> Integer.compare(a[0], b[0]));
        int count = 1;
        boolean increasing = false;
        for (int i = 1; i < n; i++) {
            if (v[i][1] > v[i - 1][1]) {
                increasing = true;
            } else if (increasing) {
                count++;
                increasing = false;
            }
        }
        return count;
    }
};