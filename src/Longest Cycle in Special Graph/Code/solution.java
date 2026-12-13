class Solution {
    public int longestCycle(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        int ans = -1;
        int[] vis = new int[n];
        for (int i = 0; i < n; i++) {
            if (vis[i] == 0) {
                int curr = i;
                ArrayList<Integer> path = new ArrayList<>();
                while (curr != -1 && vis[curr] == 0) {
                    vis[curr] = 1;
                    path.add(curr);
                    if (adj.get(curr).isEmpty()) curr = -1;
                    else curr = adj.get(curr).get(0);
                }
                if (curr != -1 && vis[curr] == 1) {
                    int len = 0;
                    boolean found = false;
                    for (int node : path) {
                        if (node == curr) found = true;
                        if (found) len++;
                    }
                    ans = Math.max(ans, len);
                }
                for (int node : path) vis[node] = 2;
            }
        }
        return ans;
    }
}