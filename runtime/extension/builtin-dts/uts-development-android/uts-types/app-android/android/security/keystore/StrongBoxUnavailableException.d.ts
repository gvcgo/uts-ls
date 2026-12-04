import Throwable from '../../../java/lang/Throwable';
import ProviderException from '../../../java/security/ProviderException';
import Class from '../../../java/lang/Class';
export default class StrongBoxUnavailableException extends ProviderException {
    public static class: Class<StrongBoxUnavailableException>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}
