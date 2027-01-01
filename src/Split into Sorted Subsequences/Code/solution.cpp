class Solution {
  public:
    int minDecreasingSub(vector<int>& arr) {
        vector<int> tails;
        for (int x : arr) {
            auto it = upper_bound(tails.begin(), tails.end(), x);
            if (it == tails.end())
                tails.push_back(x);
            else
                *it = x;
        }
        return tails.size();
    }
};