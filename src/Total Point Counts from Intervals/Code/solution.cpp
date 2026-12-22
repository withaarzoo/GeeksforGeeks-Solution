class Solution {
  public:
    vector<int> pointCounts(int n, vector<vector<int>> &intervals) {
        vector<int> res(n, 0);
        for (auto &it : intervals) {
            int l = it[0], r = it[1], c = it[2];
            res[l] += c;
            if (r + 1 < n) res[r + 1] -= c;
        }
        for (int i = 1; i < n; i++) {
            res[i] += res[i - 1];
        }
        return res;
    }
};