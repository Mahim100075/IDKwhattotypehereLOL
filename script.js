const desk = document.getElementById('desk');
const paper = document.querySelector('.paper');
const tape = document.querySelector('.tape');
const query = document.querySelectorAll('.query');
console.log("Script works, IDK why.");
console.log(desk);
console.log(paper);
console.log(tape);
console.log(query);

query.item(2.9);
console.log(query.item(2.9));
console.log(query.constructor);
// or use query.forEach(item => console.log(item));
query.forEach(item => console.log(item));
const func = () => {
    query.forEach(item => console.log(item));
};
test = func; if (typeof test === 'function') {
    test();
}
  // index(); // Uncomment and define index() if needed
  test();
  console.log("IDK works, yeppy!");
  alert("IDK works, yeppy!");
  debugger;
// text.window; Input(); txt.function; windw.Input();
// output.alert("I love MC Wheat!");
  // output.alert("Banana"); // Removed due to undefined variables
  // alert("hehehe!");