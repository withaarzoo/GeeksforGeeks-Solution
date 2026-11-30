/**
 * @param {number[][]} adj
 * @param {number} u
 * @param {number} v
 * @return {number}
 */

class Solution {
    countPaths(adj, u, v) {
        let n = adj.length;
        let indegree = new Array(n).fill(0);
        for (let i = 0; i < n; i++) {
            for (let nei of adj[i]) {
                indegree[nei]++;
            }
        }
        let q = [];
        for (let i = 0; i < n; i++) {
            if (indegree[i] === 0) q.push(i);
        }
        let topo = [];
        while (q.length > 0) {
            let node = q.shift();
            topo.push(node);
            for (let nei of adj[node]) {
                indegree[nei]--;
                if (indegree[nei] === 0) q.push(nei);
            }
        }
        const MOD = 1e9 + 7;
        let dp = new Array(n).fill(0);
        dp[u] = 1;
        for (let node of topo) {
            for (let nei of adj[node]) {
                dp[nei] = (dp[nei] + dp[node]) % MOD;
            }
        }
        return dp[v];
    }
}