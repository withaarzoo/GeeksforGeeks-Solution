class Solution {
  public:
    vector<int> rotation(int n) {
        vector<int> bit(n + 1, 0), ans(n);
        auto update = [&](int i, int v) {
            for (; i <= n; i += i & -i) bit[i] += v;
        };
        auto kth = [&](int rank) {
            int pos = 0, rem = rank + 1;
            for (int b = 20; b >= 0; --b) {
                int np = pos + (1 << b);
                if (np <= n && bit[np] < rem) {
                    pos = np;
                    rem -= bit[np];
                }
            }
            return pos + 1;
        };
        for (int i = 1; i <= n; ++i) update(i, 1);
        int s = n, cur = 0;
        for (int k = 1; k <= n; ++k) {
            int r = (cur + k) % s;
            int p = kth(r);
            ans[p - 1] = k;
            update(p, -1);
            --s;
            if (s > 0) cur = r % s;
        }
        return ans;
    }
};