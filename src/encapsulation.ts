/** encapsulation */
// access >> modify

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

    callHiddenMethod(balance: number) {
        this.addBalance(balance);
    }
}

class StudentBankAccount extends BankAccount {
    test() {
        this;
    }
}

const ranaBhaiAccount = new BankAccount(111, 'Rana', 20);
