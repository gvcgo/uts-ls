import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
import AccountsException from '../../android/accounts/AccountsException';
export default class AuthenticatorException extends AccountsException {
    public static class: Class<AuthenticatorException>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}
