/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxDepth = function(root) {
    const stack=[[root,false]];
    const res=[];
    while(stack.length>0){
        const[node,ready]=stack.pop();
        if(node===null){
            res.push(0);
        }else if(ready){
            const right=res.pop();
            const left=res.pop();
            res.push(1+Math.max(left,right));
        }else{
            stack.push([node,true]);
            stack.push([node.right,false]);
            stack.push([node.left,false]);
        }
    }
    return res[0];
};