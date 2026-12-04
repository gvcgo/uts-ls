import Throwable from '../../java/lang/Throwable';
import GeneralSecurityException from '../../java/security/GeneralSecurityException';
import Class from '../../java/lang/Class';
export default class SignatureException extends GeneralSecurityException {
    public static class: Class<SignatureException>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}
