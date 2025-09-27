// customerName: Declare a variable in global scope called customerName using the var keyword
var customerName = 'bob';

// upperCaseCustomerName(): Write a function that accesses that global customerName variable, and uppercases it
function upperCaseCustomerName() {
  customerName = customerName.toUpperCase();
}

// setBestCustomer(): Write a function that declares a variable called bestCustomer in global scope
function setBestCustomer() {
  bestCustomer = 'not bob'; // This will create a global variable (poor practice!)
}

// overwriteBestCustomer(): Function that changes the bestCustomer variable
function overwriteBestCustomer() {
  bestCustomer = 'maybe bob';
}

// leastFavoriteCustomer: Declare a constant in global scope
const leastFavoriteCustomer = 'someone';

// changeLeastFavoriteCustomer(): Function that attempts to change the constant
function changeLeastFavoriteCustomer() {
  // This will throw an error when called because you can't reassign a constant
  leastFavoriteCustomer = 'someone else';
}
