/**
 * @param {number[][][]} adj
 * @return {number}
 */

class Solution {
    primMST(adj) {
        const n = adj.length;
        const vis = new Array(n).fill(false);
        const pq = new MinPriorityQueue({ priority: x => x[0] });
        let ans = 0;
        pq.enqueue([0, 0]);
        while(!pq.isEmpty()){
            const [w, u] = pq.dequeue().element;
            if(vis[u]) continue;
            vis[u] = true;
            ans += w;
            for(const [v, wt] of adj[u]){
                if(!vis[v]) pq.enqueue([wt, v]);
            }
        }
        return ans;
    }
}