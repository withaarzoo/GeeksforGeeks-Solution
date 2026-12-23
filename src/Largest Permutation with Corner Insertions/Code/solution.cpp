class Solution {
  public:
    vector<int> largestPermutation(vector<int> &arr) {
        vector<int> left, right;
        for (int x : arr) {
            if (left.empty() || x >= left.back()) {
                left.push_back(x);
            } else {
                right.push_back(x);
            }
        }
        reverse(left.begin(), left.end());
        left.insert(left.end(), right.begin(), right.end());
        return left;
    }
};