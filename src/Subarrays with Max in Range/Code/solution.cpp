class Solution {
  public:
    int countSubarrays(vector<int>& arr, int l, int r) {
        auto count = [&](int x) -> long long {
            long long res = 0;
            int n = arr.size();
            int i = 0;
            while (i < n) {
                if (arr[i] > x) {
                    i++;
                    continue;
                }
                int j = i;
                while (j < n && arr[j] <= x) j++;
                long long m = j - i;
                res += m * (m + 1) / 2;
                i = j;
            }
            return res;
        };
        return count(r) - count(l - 1);
    }
};