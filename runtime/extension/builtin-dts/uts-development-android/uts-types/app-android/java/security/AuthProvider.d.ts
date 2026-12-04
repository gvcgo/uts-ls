import CallbackHandler from '../../javax/security/auth/callback/CallbackHandler';
import Class from '../../java/lang/Class';
import Subject from '../../javax/security/auth/Subject';
import Provider from '../../java/security/Provider';
export default class AuthProvider extends Provider {
    public static class: Class<AuthProvider>;
    protected constructor(param0: string, param1: number, param2: string);
    public logout(): void;
    public login(param0: Subject, param1: CallbackHandler): void;
    public setCallbackHandler(param0: CallbackHandler): void;
}
