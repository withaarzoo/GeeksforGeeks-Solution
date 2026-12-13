/**
 * @param {number[][]} adj
 * @returns {number}
 */

class Solution {
    longestCycle(adj) {
        const n = adj.length;
        let ans = -1;
        const vis = new Array(n).fill(0);
        for (let i = 0; i < n; i++) {
            if (vis[i] === 0) {
                let curr = i;
                const path = [];
                while (curr !== -1 && vis[curr] === 0) {
                    vis[curr] = 1;
                    path.push(curr);
                    if (adj[curr].length === 0) curr = -1;
                    else curr = adj[curr][0];
                }
                if (curr !== -1 && vis[curr] === 1) {
                    let len = 0;
                    let found = false;
                    for (const node of path) {
                        if (node === curr) found = true;
                        if (found) len++;
                    }
                    ans = Math.max(ans, len);
                }
                for (const node of path) vis[node] = 2;
            }
        }
        return ans;
    }
}