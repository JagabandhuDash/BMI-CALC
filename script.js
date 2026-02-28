// Get Values
const weight = document.querySelector("#weight")
const height = document.querySelector("#height") 
const para = document.querySelector("#bmi")
const result = document.querySelector("#result")
console.log(result);





const calc = () =>{


  const w =  Number(weight.value)
  const h = Number((height.value))/100

  if(w === 0 || h === 0 || isNaN(w) || isNaN(h)){
    alert("Required Fields Cannot Be Blank! ")
    
  }
  
  const r = w/(h*h)

 let status = "";
  if (r < 18.5) status = "Underweight";
  else if (r < 25) status = "Normal";
  else status = "Overweight";
 
  para.innerHTML = `Your BMI Is: ${r}`
  result.innerHTML = `You Are: ${status}`
}




