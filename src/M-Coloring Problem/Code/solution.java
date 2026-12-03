class Solution {
    private boolean isSafe(int node, ArrayList<ArrayList<Integer>> adj, int[] color, int c) {
        for (int neigh : adj.get(node)) {
            if (color[neigh] == c) return false;
        }
        return true;
    }

    private boolean solve(int node, ArrayList<ArrayList<Integer>> adj, int m, int[] color) {
        if (node == adj.size()) return true;
        for (int c = 1; c <= m; c++) {
            if (isSafe(node, adj, color, c)) {
                color[node] = c;
                if (solve(node + 1, adj, m, color)) return true;
                color[node] = 0;
            }
        }
        return false;
    }

    public boolean graphColoring(ArrayList<ArrayList<Integer>> adj, int m) {
        int V = adj.size();
        int[] color = new int[V];
        return solve(0, adj, m, color);
    }
}