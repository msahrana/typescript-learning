/** access >> modify */

class BankAccount {
    public readonly userId: number;
    public userName: string;
    private _userBalance: number;

    constructor(userId: number, userName: string, userBalance: number) {
        this.userId = userId;
        this.userName = userName;
        this._userBalance = userBalance;
    }

    private addBalance(balance: number) {
        this._userBalance = this._userBalance + balance;
    }
}

class StudentBankAccount extends BankAccount {
    test() {
        this.userBalance;
    }
}

const ranaBhaiAccount = new BankAccount(111, 'Rana', 20);

ranaBhaiAccount.addBalance(100);
ranaBhaiAccount.addBalance(50);

console.log(ranaBhaiAccount);
