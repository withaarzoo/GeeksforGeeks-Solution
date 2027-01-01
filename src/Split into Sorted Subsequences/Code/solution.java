class Solution {
    public int minDecreasingSub(ArrayList<Integer> arr) {
        ArrayList<Integer> tails = new ArrayList<>();
        for (int x : arr) {
            int lo = 0, hi = tails.size();
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (tails.get(mid) <= x)
                    lo = mid + 1;
                else
                    hi = mid;
            }
            if (lo == tails.size())
                tails.add(x);
            else
                tails.set(lo, x);
        }
        return tails.size();
    }
}