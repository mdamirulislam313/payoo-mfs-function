function getInputFieldValueById(id){
   const inputValue = document.getElementById(id).value;
   const inputNumber = parseFloat (inputValue); 
    return inputNumber;

}

function getTextFieldValueById(id){
    const texValue = document.getElementById(id).innerText;
    const textNumber = parseFloat (texValue);
    return textNumber;
}