/** budget.js — pure budget logic (no DOM, no storage). MIT */
<<<<<<< HEAD

/** Format a number as Philippine peso, e.g. "₱1,250.00". */

=======
/** Format a number as Philippine peso, e.g. "₱1,250.00". */
>>>>>>> ab029318ff6279dea1782167bf6a81ecd00a26cc
export function peso(n) {
    return new Intl.NumberFormat('en-PH', {
        style: 'currency', currency: 'PHP',
    }).format(n);
}
<<<<<<< HEAD
=======

>>>>>>> ab029318ff6279dea1782167bf6a81ecd00a26cc
/** Date -> "YYYY-MM-DD" in local time. */
export function toISODate(d) {
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${m}-${day}`;
<<<<<<< HEAD
=======

>>>>>>> ab029318ff6279dea1782167bf6a81ecd00a26cc
}
/** "YYYY-MM-DD" -> Date at local midnight. */
export function fromISODate(s) {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);

}