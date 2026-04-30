function createBank(amount) {
  let balance = amount;

  return {
    getBalance() {
      console.log(balance);
    },
    withdraw(value) {
      console.log((balance -= value));
    },
    deposit(value) {
      console.log((balance += value));
    },
  };
}

const bank = createBank(100);

bank.getBalance();
bank.withdraw(20);
bank.deposit(50);
