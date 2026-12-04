import Account from '../../android/accounts/Account';
import Class from '../../java/lang/Class';
export default interface OnAccountsUpdateListener {
    onAccountsUpdated(param0: Account[]): void;
}
