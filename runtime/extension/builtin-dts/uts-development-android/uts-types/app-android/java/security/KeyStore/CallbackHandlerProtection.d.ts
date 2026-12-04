import CallbackHandler from '../../../javax/security/auth/callback/CallbackHandler';
import ProtectionParameter from '../../../java/security/KeyStore/ProtectionParameter';
import Class from '../../../java/lang/Class';
export default class CallbackHandlerProtection implements ProtectionParameter {
    public static class: Class<CallbackHandlerProtection>;
    public constructor(param0: CallbackHandler);
    public getCallbackHandler(): CallbackHandler;
}
