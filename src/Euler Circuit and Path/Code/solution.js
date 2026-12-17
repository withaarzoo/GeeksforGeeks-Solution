/**
 * @param {number[][]} adj
 * @return {number}
 */

class Solution {

    isEulerCircuit(adj) {
        let n = adj.length;
        let deg = new Array(n);
        let odd = 0, start = -1;
        for (let i = 0; i < n; i++) {
            deg[i] = adj[i].length;
            if (deg[i] & 1) odd++;
            if (deg[i] > 0) start = i;
        }
        if (odd > 2) return 0;
        if (start === -1) return 2;
        let vis = new Array(n).fill(false);
        let st = [start];
        vis[start] = true;
        while (st.length) {
            let u = st.pop();
            for (let v of adj[u]) {
                if (!vis[v]) {
                    vis[v] = true;
                    st.push(v);
                }
            }
        }
        for (let i = 0; i < n; i++) {
            if (deg[i] > 0 && !vis[i]) return 0;
        }
        return odd === 0 ? 2 : 1;
    }
}