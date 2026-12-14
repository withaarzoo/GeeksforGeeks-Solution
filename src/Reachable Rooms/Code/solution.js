/**
 * @param {number} n
 * @param {number[][]} gates
 * @return {number}
 */

class Solution {
    reachableRooms(n, gates) {
        const adj = Array.from({length: n + 1}, () => []);
        const radj = Array.from({length: n + 1}, () => []);
        for (const [u, v] of gates) {
            adj[u].push(v);
            radj[v].push(u);
        }
        const vis = new Array(n + 1).fill(false);
        const order = [];
        const dfs1 = (u) => {
            vis[u] = true;
            for (const v of adj[u]) if (!vis[v]) dfs1(v);
            order.push(u);
        };
        for (let i = 1; i <= n; i++) if (!vis[i]) dfs1(i);
        const comp = new Array(n + 1).fill(-1);
        let cid = 0;
        const dfs2 = (u, c) => {
            comp[u] = c;
            for (const v of radj[u]) if (comp[v] === -1) dfs2(v, c);
        };
        for (let i = order.length - 1; i >= 0; i--) {
            const u = order[i];
            if (comp[u] === -1) {
                dfs2(u, cid);
                cid++;
            }
        }
        const outdeg = new Array(cid).fill(0);
        for (let u = 1; u <= n; u++) {
            for (const v of adj[u]) {
                if (comp[u] !== comp[v]) outdeg[comp[u]]++;
            }
        }
        let sinks = 0, sinkId = -1;
        for (let i = 0; i < cid; i++) {
            if (outdeg[i] === 0) {
                sinks++;
                sinkId = i;
            }
        }
        if (sinks !== 1) return 0;
        let cnt = 0;
        for (let i = 1; i <= n; i++) if (comp[i] === sinkId) cnt++;
        return cnt;
    }
}