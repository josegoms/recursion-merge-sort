function mergeSort(arr) {
    //Base case
    if (arr.length < 2) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = arr.slice(0, mid);
    const right = arr.slice(mid);

    //Recursion call
    const leftPiece = mergeSort(left);
    const rightPiece = mergeSort(right);

    //Soon-to-be returned array
    let merged = new Array();

    //Sorting
    while (leftPiece.length > 0 || rightPiece.length > 0) {
        if (leftPiece.length === 0) {
            const shifted  = rightPiece.shift();
            merged.push(shifted);
        } else if (rightPiece.length === 0) {
            const shifted = leftPiece.shift();
            merged.push(shifted);
        } else if (leftPiece[0] === rightPiece[0]) {
            const shifted = leftPiece.shift();
            merged.push(shifted);
        } else if (leftPiece[0] < rightPiece[0]) {
            const shifted = leftPiece.shift();
            merged.push(shifted);
        } else if (rightPiece[0] < leftPiece[0]) {
            const shifted = rightPiece.shift();
            merged.push(shifted);
        }
    }

    //Return result array stack by stack
    return merged;
}