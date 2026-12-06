class Solution {
    public ArrayList<ArrayList<Integer>> findAncestors(
        ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        ArrayList<ArrayList<Integer>> rev = new ArrayList<>();
        for (int i = 0; i < V; i++) rev.add(new ArrayList<>());
        for (int u = 0; u < V; u++) {
            for (int v : adj.get(u)) {
                rev.get(v).add(u);
            }
        }
        ArrayList<ArrayList<Integer>> ans = new ArrayList<>();
        for (int i = 0; i < V; i++) ans.add(new ArrayList<>());
        for (int i = 0; i < V; i++) {
            boolean[] vis = new boolean[V];
            ArrayList<Integer> temp = new ArrayList<>();
            dfs(i, rev, vis, temp);
            Collections.sort(temp);
            ans.set(i, temp);
        }
        return ans;
    }
    private void dfs(int node, ArrayList<ArrayList<Integer>> rev,
                     boolean[] vis, ArrayList<Integer> temp) {
        vis[node] = true;
        for (int nei : rev.get(node)) {
            if (!vis[nei]) {
                temp.add(nei);
                dfs(nei, rev, vis, temp);
            }
        }
    }
}