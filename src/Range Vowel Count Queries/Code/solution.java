class Solution {
    public ArrayList<Integer> countVowels(String s, int[][] queries) {
        int n = s.length();
        int[] prefix = new int[n + 1];
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            prefix[i + 1] = prefix[i] + (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u' ? 1 : 0);
        }
        ArrayList<Integer> ans = new ArrayList<>();
        for (int[] q : queries) {
            ans.add(prefix[q[1] + 1] - prefix[q[0]]);
        }
        return ans;
    }
}