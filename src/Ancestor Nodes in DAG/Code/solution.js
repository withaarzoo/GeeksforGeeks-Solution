/**
 * @param {number[][]} adj
 * @returns {number[][]}
 */

class Solution {
    findAncestors(adj) {
        const V = adj.length;
        const rev = Array.from({ length: V }, () => []);
        for (let u = 0; u < V; u++) {
            for (const v of adj[u]) {
                rev[v].push(u);
            }
        }
        const ans = Array.from({ length: V }, () => []);
        for (let i = 0; i < V; i++) {
            const vis = new Array(V).fill(false);
            const temp = [];
            const dfs = (node) => {
                vis[node] = true;
                for (const nei of rev[node]) {
                    if (!vis[nei]) {
                        temp.push(nei);
                        dfs(nei);
                    }
                }
            };
            dfs(i);
            temp.sort((a, b) => a - b);
            ans[i] = temp;
        }
        return ans;
    }
}