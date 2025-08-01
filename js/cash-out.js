document.getElementById('cash-out-form').querySelector('button').addEventListener('click', (event) => {
  event.preventDefault();

  const cashOut = getInputFieldValueById('input-cash-out');
  const pin = parseInt(document.getElementById('cash-out-pin').value);

  if (pin === 1234 && !isNaN(cashOut)) {
    const balance = getTextFieldValueById('account-balance');

    if (cashOut <= balance) {
      const newBalance = balance - cashOut;
      document.getElementById('account-balance').innerText = newBalance;

      const p = document.createElement('p');
      p.innerText = `Cash Out: ${cashOut} Tk. Balance: ${newBalance}`;
      document.getElementById('transaction-container').appendChild(p);
    } else {
      alert('Not enough balance!');
    }
  } else {
    alert('Wrong PIN or invalid amount!');
  }
});