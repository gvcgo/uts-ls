import Throwable from '../../../java/lang/Throwable';
import IdentityCredentialException from '../../../android/security/identity/IdentityCredentialException';
import Class from '../../../java/lang/Class';
export default class NoAuthenticationKeyAvailableException extends IdentityCredentialException {
    public static class: Class<NoAuthenticationKeyAvailableException>;
    public constructor(param0: string);
    public constructor(param0: string, param1: Throwable);
}
