class Solution {
  public:
    int minTime(vector<int>& times) {
        int n = times.size();
        if (n == 1) return times[0];
        sort(times.begin(), times.end());
        if (n == 2) return times[1];
        if (n == 3) return times[0] + times[1] + times[2];
        int total = 0;
        int i = n - 1;
        while (i >= 3) {
            int opt1 = times[1] + times[0] + times[i] + times[1];
            int opt2 = times[i] + times[0] + times[i - 1] + times[0];
            total += min(opt1, opt2);
            i -= 2;
        }
        if (i == 2) total += times[0] + times[1] + times[2];
        else if (i == 1) total += times[1];
        else total += times[0];
        return total;
    }
};