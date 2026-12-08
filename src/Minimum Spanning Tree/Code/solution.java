class Solution {
    public int primMST(ArrayList<ArrayList<ArrayList<Integer>>> adj) {
        int n = adj.size();
        boolean[] vis = new boolean[n];
        PriorityQueue<int[]> pq = new PriorityQueue<>((a,b) -> a[0] - b[0]);
        int ans = 0;
        pq.offer(new int[]{0, 0});
        while(!pq.isEmpty()){
            int[] cur = pq.poll();
            int w = cur[0], u = cur[1];
            if(vis[u]) continue;
            vis[u] = true;
            ans += w;
            for(ArrayList<Integer> edge : adj.get(u)){
                int v = edge.get(0), wt = edge.get(1);
                if(!vis[v]) pq.offer(new int[]{wt, v});
            }
        }
        return ans;
    }
}