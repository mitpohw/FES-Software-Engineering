let arry=[10, 20, 30, 40, 50];
console.log(firstElement(arry));


//first element of array
function firstElement(arr) {
    return arr[0];
}

//last element of array
cosole.log(lastElement(arry));

function lastElement(arr) {
    return arr[arr.length - 1];
}

//add element to the end of array
arr.push(2000);
arr.filter(function (value) {
    return value > 20;
}
);



/*lets filter out all the 'fail' elements from the array


example: ['A+', 'fail', 'A', 'fail', 'A+'] => ['A+', 'A', 'pass']
[fail', 'fail', 'B'] => ['B']
[fail'] => []
*/
let grades = ['A+', 'fail', 'A', 'fail', 'A+'];
let goodGrades = grades.filter(function (value) {
    return value !== 'fail';

});
console.log(goodGrades);