class Solution {
    public ArrayList<Integer> rotation(int n) {
        int[] bit = new int[n + 1];
        int[] ans = new int[n];
        for (int i = 1; i <= n; i++) {
            for (int j = i; j <= n; j += j & -j) bit[j]++;
        }
        int s = n, cur = 0;
        for (int k = 1; k <= n; k++) {
            int r = (cur + k) % s;
            int pos = 0, rem = r + 1;
            for (int b = 20; b >= 0; b--) {
                int np = pos + (1 << b);
                if (np <= n && bit[np] < rem) {
                    pos = np;
                    rem -= bit[np];
                }
            }
            int p = pos + 1;
            ans[p - 1] = k;
            for (int j = p; j <= n; j += j & -j) bit[j]--;
            s--;
            if (s > 0) cur = r % s;
        }
        ArrayList<Integer> res = new ArrayList<>();
        for (int x : ans) res.add(x);
        return res;
    }
}