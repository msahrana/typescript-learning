/** getter & setter*/
// 1. setter
class BankAccount {
    public readonly userId: number;
    public userName: string;
    private _userBalance: number;

    constructor(userId: number, userName: string, userBalance: number) {
        this.userId = userId;
        this.userName = userName;
        this._userBalance = userBalance;
    }

    //   // balance k set krtese
    //   addBalance(balance: number) {
    //    return this._userBalance = this._userBalance + balance;
    //   }

    // setter use kre krte chai

    set addBalance(amount: number) {
        this._userBalance = this._userBalance + amount;
    }

    // 2. getter

    //   getBalance() {
    //     return this._userBalance;
    //   }

    // getter use kore get korte chai
    get getBalance() {
        return this._userBalance;
    }
}

const ranaBhaiAccount = new BankAccount(111, 'Rana', 20);

// ranaBhaiAccount.addBalance(100); // function call krte hsse
// ranaBhaiAccount.addBalance(60);

// console.log(ranaBhaiAccount.getBalance()); // function call krte hsse

ranaBhaiAccount.addBalance = 100;
ranaBhaiAccount.addBalance = 60;

console.log(ranaBhaiAccount.getBalance);
console.log(ranaBhaiAccount);
