document.querySelectorAll(".contribution").forEach(input => {
    input.addEventListener("input", updateTotals);
  });
  
  function updateTotals() {
    const names = ["sarah", "collins", "daniel"];
    let grandTotal = 0;
  
    names.forEach(name => {
      const inputs = document.querySelectorAll(`input[data-name='${name}']`);
      let total = 0;
  
      inputs.forEach(input => {
        total += parseFloat(input.value) || 0;
      });
  
      document.getElementById(`total-${name}`).textContent = total;
      grandTotal += total;
    });
  
    document.getElementById("grandTotal").textContent = grandTotal;
  }
  

const Person= function(name, yearOfBirth, occupation){
  this.name=name
  this.yearOfBirth=yearOfBirth
  this.occupation=occupation
  this.birthDate=function(){
    console.log( 2025-this.yearOfBirth )
  }
}

const dan=new Person("Daniel",1996,"Software Engineer");







const userArray = ["Daniel Nganga",25]
localStorage.setItem('user', JSON.stringify(userArray));


localStorage.getItem('user') //["Daniel Nganga",25]
//We make use of the JSON.parse()
//which converts a JSON string into a JavaScript object:
const userData = JSON.parse(localStorage.getItem('user'));
console.log(userData); 

let point = {
  x: 100,
  y: 200,
  set positionX(x) {this.x = x;}// Insert line of code here.
}
point.positionX = 0;
console.log(point.x)