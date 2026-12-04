import Class from '../../java/lang/Class';
import AccountManagerFuture from '../../android/accounts/AccountManagerFuture';
export default interface AccountManagerCallback<V> {
    run(param0: AccountManagerFuture<any>): void;
}
