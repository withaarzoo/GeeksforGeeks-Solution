class Solution {
    int reachableRooms(int n, int gates[][]) {
        List<List<Integer>> adj = new ArrayList<>();
        List<List<Integer>> radj = new ArrayList<>();
        for (int i = 0; i <= n; i++) {
            adj.add(new ArrayList<>());
            radj.add(new ArrayList<>());
        }
        for (int[] g : gates) {
            int u = g[0], v = g[1];
            adj.get(u).add(v);
            radj.get(v).add(u);
        }
        boolean[] vis = new boolean[n + 1];
        List<Integer> order = new ArrayList<>();
        for (int i = 1; i <= n; i++) {
            if (!vis[i]) dfs1(i, adj, vis, order);
        }
        int[] comp = new int[n + 1];
        Arrays.fill(comp, -1);
        int cid = 0;
        for (int i = order.size() - 1; i >= 0; i--) {
            int u = order.get(i);
            if (comp[u] == -1) {
                dfs2(u, cid, radj, comp);
                cid++;
            }
        }
        int[] outdeg = new int[cid];
        for (int u = 1; u <= n; u++) {
            for (int v : adj.get(u)) {
                if (comp[u] != comp[v]) outdeg[comp[u]]++;
            }
        }
        int sinks = 0, sinkId = -1;
        for (int i = 0; i < cid; i++) {
            if (outdeg[i] == 0) {
                sinks++;
                sinkId = i;
            }
        }
        if (sinks != 1) return 0;
        int cnt = 0;
        for (int i = 1; i <= n; i++) if (comp[i] == sinkId) cnt++;
        return cnt;
    }
    void dfs1(int u, List<List<Integer>> adj, boolean[] vis, List<Integer> order) {
        vis[u] = true;
        for (int v : adj.get(u)) if (!vis[v]) dfs1(v, adj, vis, order);
        order.add(u);
    }
    void dfs2(int u, int c, List<List<Integer>> radj, int[] comp) {
        comp[u] = c;
        for (int v : radj.get(u)) if (comp[v] == -1) dfs2(v, c, radj, comp);
    }
}