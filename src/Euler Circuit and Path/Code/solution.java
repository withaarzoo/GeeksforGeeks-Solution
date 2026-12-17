class Solution {
    public int isEulerCircuit(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        int[] deg = new int[n];
        int odd = 0, start = -1;
        for (int i = 0; i < n; i++) {
            deg[i] = adj.get(i).size();
            if ((deg[i] & 1) == 1) odd++;
            if (deg[i] > 0) start = i;
        }
        if (odd > 2) return 0;
        if (start == -1) return 2;
        boolean[] vis = new boolean[n];
        Stack<Integer> st = new Stack<>();
        st.push(start);
        vis[start] = true;
        while (!st.isEmpty()) {
            int u = st.pop();
            for (int v : adj.get(u)) {
                if (!vis[v]) {
                    vis[v] = true;
                    st.push(v);
                }
            }
        }
        for (int i = 0; i < n; i++) {
            if (deg[i] > 0 && !vis[i]) return 0;
        }
        return odd == 0 ? 2 : 1;
    }
}