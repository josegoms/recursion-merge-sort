function fibsRec(size) {
    //Base cases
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

    //First elements
    let sequence = [0, 1];

    //Loop to create new elements
    while (size > sequence.length) {
        sequence.push(sequence[sequence.length - 2] + sequence[sequence.length - 1]);
    }

    return sequence;
}
