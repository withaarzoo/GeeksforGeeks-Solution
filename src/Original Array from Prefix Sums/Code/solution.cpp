class Solution {
  public:
    vector<int> decodeArray(vector<int> &presum) {
        int n = presum.size();
        vector<int> original(n);
        original[0] = presum[0];
        for (int i = 1; i < n; i++) {
            original[i] = presum[i] - presum[i - 1];
        }
        return original;
    }
};