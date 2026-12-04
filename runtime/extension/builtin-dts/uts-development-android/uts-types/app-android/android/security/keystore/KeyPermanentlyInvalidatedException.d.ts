import Throwable from '../../../java/lang/Throwable';
import Class from '../../../java/lang/Class';
import InvalidKeyException from '../../../java/security/InvalidKeyException';
export default class KeyPermanentlyInvalidatedException extends InvalidKeyException {
    public static class: Class<KeyPermanentlyInvalidatedException>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: string, param1: Throwable);
}
