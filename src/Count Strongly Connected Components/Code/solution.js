class Solution {
    countSCC(adj) {
        const V = adj.length;
        let visited = new Array(V).fill(false);
        const st = [];
        const dfs1 = (u) => {
            visited[u] = true;
            for (const v of adj[u]) {
                if (!visited[v]) dfs1(v);
            }
            st.push(u);
        };
        for (let i = 0; i < V; i++) {
            if (!visited[i]) dfs1(i);
        }
        const radj = Array.from({length: V}, () => []);
        for (let u = 0; u < V; u++) {
            for (const v of adj[u]) {
                radj[v].push(u);
            }
        }
        visited = new Array(V).fill(false);
        let count = 0;
        const dfs2 = (u) => {
            visited[u] = true;
            for (const v of radj[u]) {
                if (!visited[v]) dfs2(v);
            }
        };
        while (st.length) {
            const u = st.pop();
            if (!visited[u]) {
                dfs2(u);
                count++;
            }
        }
        return count;
    }
}