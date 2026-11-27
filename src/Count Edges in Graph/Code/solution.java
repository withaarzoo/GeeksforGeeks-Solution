class Solution {
    public int countEdges(ArrayList<ArrayList<Integer>> adj) {
        int total = 0;
        for (ArrayList<Integer> list : adj) {
            total += list.size();
        }
        return total / 2;
    }
}