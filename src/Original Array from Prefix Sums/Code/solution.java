class Solution {
    public ArrayList<Integer> decodeArray(int[] presum) {
        int n = presum.length;
        ArrayList<Integer> original = new ArrayList<>(n);
        original.add(presum[0]);
        for (int i = 1; i < n; i++) {
            original.add(presum[i] - presum[i - 1]);
        }
        return original;
    }
}