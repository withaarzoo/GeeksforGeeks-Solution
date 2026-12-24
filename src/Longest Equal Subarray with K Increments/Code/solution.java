class Solution {
    public int longestEqualK(int[] arr, int k) {
        int n = arr.length;
        long sum = 0;
        int left = 0, ans = 0;
        Deque<Integer> dq = new ArrayDeque<>();
        for (int right = 0; right < n; right++) {
            sum += arr[right];
            while (!dq.isEmpty() && arr[dq.peekLast()] <= arr[right])
                dq.pollLast();
            dq.offerLast(right);
            while (sum > 0 && (long) arr[dq.peekFirst()] * (right - left + 1) - sum > k) {
                sum -= arr[left];
                if (dq.peekFirst() == left)
                    dq.pollFirst();
                left++;
            }
            ans = Math.max(ans, right - left + 1);
        }
        return ans;
    }
}