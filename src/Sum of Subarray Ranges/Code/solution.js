class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    subarrayRanges(arr) {
        const n = arr.length;
        const left = new Array(n);
        const right = new Array(n);
        const st = [];
        
        for (let i = 0; i < n; i++) {
            while (st.length && arr[st[st.length - 1]] < arr[i]) st.pop();
            left[i] = st.length ? st[st.length - 1] : -1;
            st.push(i);
        }
        st.length = 0;
        for (let i = n - 1; i >= 0; i--) {
            while (st.length && arr[st[st.length - 1]] <= arr[i]) st.pop();
            right[i] = st.length ? st[st.length - 1] : n;
            st.push(i);
        }
        let maxSum = 0;
        for (let i = 0; i < n; i++) {
            maxSum += arr[i] * (i - left[i]) * (right[i] - i);
        }
        
        st.length = 0;
        for (let i = 0; i < n; i++) {
            while (st.length && arr[st[st.length - 1]] > arr[i]) st.pop();
            left[i] = st.length ? st[st.length - 1] : -1;
            st.push(i);
        }
        st.length = 0;
        for (let i = n - 1; i >= 0; i--) {
            while (st.length && arr[st[st.length - 1]] >= arr[i]) st.pop();
            right[i] = st.length ? st[st.length - 1] : n;
            st.push(i);
        }
        let minSum = 0;
        for (let i = 0; i < n; i++) {
            minSum += arr[i] * (i - left[i]) * (right[i] - i);
        }
        
        return maxSum - minSum;
    }
}