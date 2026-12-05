class Solution {
    public int countSCC(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        boolean[] visited = new boolean[V];
        Stack<Integer> st = new Stack<>();
        for (int i = 0; i < V; i++) {
            if (!visited[i]) dfs1(i, adj, visited, st);
        }
        ArrayList<ArrayList<Integer>> radj = new ArrayList<>();
        for (int i = 0; i < V; i++) radj.add(new ArrayList<>());
        for (int u = 0; u < V; u++) {
            for (int v : adj.get(u)) {
                radj.get(v).add(u);
            }
        }
        Arrays.fill(visited, false);
        int count = 0;
        while (!st.isEmpty()) {
            int u = st.pop();
            if (!visited[u]) {
                dfs2(u, radj, visited);
                count++;
            }
        }
        return count;
    }
    private void dfs1(int u, ArrayList<ArrayList<Integer>> adj, boolean[] visited, Stack<Integer> st) {
        visited[u] = true;
        for (int v : adj.get(u)) {
            if (!visited[v]) dfs1(v, adj, visited, st);
        }
        st.push(u);
    }
    private void dfs2(int u, ArrayList<ArrayList<Integer>> radj, boolean[] visited) {
        visited[u] = true;
        for (int v : radj.get(u)) {
            if (!visited[v]) dfs2(v, radj, visited);
        }
    }
}