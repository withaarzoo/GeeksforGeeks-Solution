class Solution {
  public:
    int longestEqualK(vector<int>& arr, int k) {
        int n = arr.size();
        long long sum = 0;
        int left = 0, ans = 0;
        deque<int> dq;
        for (int right = 0; right < n; right++) {
            sum += arr[right];
            while (!dq.empty() && arr[dq.back()] <= arr[right])
                dq.pop_back();
            dq.push_back(right);
            while (sum > 0 && (long long)arr[dq.front()] * (right - left + 1) - sum > k) {
                sum -= arr[left];
                if (dq.front() == left)
                    dq.pop_front();
                left++;
            }
            ans = max(ans, right - left + 1);
        }
        return ans;
    }
};