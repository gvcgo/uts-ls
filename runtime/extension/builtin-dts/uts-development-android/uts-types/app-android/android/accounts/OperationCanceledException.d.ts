import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
import AccountsException from '../../android/accounts/AccountsException';
export default class OperationCanceledException extends AccountsException {
    public static class: Class<OperationCanceledException>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}
