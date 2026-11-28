class Solution {
    public boolean checkPath(ArrayList<ArrayList<Integer>> adj, int u, int v) {
        int n = adj.size();
        boolean[] vis = new boolean[n];
        Queue<Integer> q = new LinkedList<>();
        q.add(u);
        vis[u] = true;
        while (!q.isEmpty()) {
            int curr = q.poll();
            if (curr == v) return true;
            for (int nei : adj.get(curr)) {
                if (!vis[nei]) {
                    vis[nei] = true;
                    q.add(nei);
                }
            }
        }
        return false;
    }
}