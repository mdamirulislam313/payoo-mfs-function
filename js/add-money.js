// document.getElementById('btn-add-money')
// .addEventListener('click',function(event){
//     event.preventDefault();

//     const inputAddMony = document.getElementById('input-add-money').value;
//     const inputPin = document.getElementById('input-pin-number').value;
//     const balance = document.getElementById('account-balance').innerText;
//     console.log(inputAddMony,inputPin,balance)
//     if(inputPin === '0123'){
//         const inputAddMonyNumber = parseFloat (inputAddMony);
//         const balanceNumber = parseFloat (balance)
//         const newNumber = inputAddMonyNumber + balanceNumber;
//         document.getElementById('account-balance').innerText=newNumber;
//     } 
//     else{
//         alert('wrong your pin number')
//     }
// })







document.getElementById('btn-add-money')
.addEventListener('click',function(event){
    event.preventDefault();

    console.log('add money button click')
    // // getInputFieldValueById();
    // const addMoney = getInputFieldValueById();
    // console.log('add money value',addMoney)

    const addMoney = getInputFieldValueById('input-add-money');
    const pinNumber = getInputFieldValueById ('input-pin-number');
    console.log('add money wite parameter',addMoney,pinNumber);

})