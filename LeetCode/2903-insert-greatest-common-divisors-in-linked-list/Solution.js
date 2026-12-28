/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var insertGreatestCommonDivisors = function(head) {
    let current = head;

    function gcd(a, b) {
        while (b !== 0) {
            let temp = b;
            b = a % b;
            a = temp;
        }

        return a;
    }

    while (current !== null && current.next !== null) {

        let gcdValue = gcd(current.val, current.next.val);

        let newNode = new ListNode(gcdValue);

        newNode.next = current.next;
        current.next = newNode;

        current = newNode.next;
    }

    return head;
};