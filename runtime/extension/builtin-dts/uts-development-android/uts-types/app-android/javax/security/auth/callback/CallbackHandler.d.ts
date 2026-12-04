import Class from '../../../../java/lang/Class';
import Callback from '../../../../javax/security/auth/callback/Callback';
export default interface CallbackHandler {
    handle(param0: Callback[]): void;
}
