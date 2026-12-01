/**
 * @param {number[][]} adj
 * @returns {boolean}
 */
class Solution {
    isCycle(adj) {
        const V = adj.length;
        const vis = new Array(V).fill(false);
        
        const dfs = (u, par) => {
            vis[u] = true;
            for (const v of adj[u]) {
                if (v === par) continue;
                if (vis[v]) return true;
                if (dfs(v, u)) return true;
            }
            return false;
        };
        
        for (let i = 0; i < V; i++) {
            if (!vis[i]) {
                if (dfs(i, -1)) return true;
            }
        }
        return false;
    }
}