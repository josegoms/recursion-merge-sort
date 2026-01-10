function fibsRec(size) {
    //Base case
    if (size === 0) throw Error("Size must be higher than 0");
    else if (size === 1) return [0];
    else if (size === 2) return [0, 1];

    //Recursion call
    let sequence = fibsRec(size - 1);

    //Pushing new values into array
    sequence.push(sequence[sequence.length - 2] + sequence[sequence.length - 1]);
    return sequence;
}

function fibsInt(size) {
    //Base case
    if (size === 0) throw Error("Size must be higher than 0");
    else if (size === 1) return [0];

    let sequence = [0, 1];

    while (size > sequence.length) {
        sequence.push(sequence[sequence.length - 2] + sequence[sequence.length - 1]);
    }

    return sequence;
}

let test = fibsInt(10);
console.log(test);