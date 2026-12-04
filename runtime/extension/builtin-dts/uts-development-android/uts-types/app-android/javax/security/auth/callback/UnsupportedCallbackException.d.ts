import Class from '../../../../java/lang/Class';
import Exception from '../../../../java/lang/Exception';
import Callback from '../../../../javax/security/auth/callback/Callback';
export default class UnsupportedCallbackException extends Exception {
    public static class: Class<UnsupportedCallbackException>;
    public constructor(param0: Callback);
    public constructor(param0: Callback, param1: string);
    public getCallback(): Callback;
}
