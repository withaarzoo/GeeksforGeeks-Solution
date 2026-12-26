class Solution {
  public:
    int minDeques(vector<int>& arr) {
        int n = arr.size();
        if (n == 0) return 0;
        vector<pair<int, int>> v;
        for (int i = 0; i < n; i++) {
            v.push_back({arr[i], i});
        }
        sort(v.begin(), v.end());
        int count = 1;
        bool increasing = false;
        for (int i = 1; i < n; i++) {
            if (v[i].second > v[i - 1].second) {
                increasing = true;
            } else if (increasing) {
                count++;
                increasing = false;
            }
        }
        return count;
    }
};