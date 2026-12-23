class Solution {
    public ArrayList<Integer> largestPermutation(int[] arr) {
        ArrayList<Integer> left = new ArrayList<>();
        ArrayList<Integer> right = new ArrayList<>();
        for (int x : arr) {
            if (left.isEmpty() || x >= left.get(left.size() - 1)) {
                left.add(x);
            } else {
                right.add(x);
            }
        }
        Collections.reverse(left);
        left.addAll(right);
        return left;
    }
}