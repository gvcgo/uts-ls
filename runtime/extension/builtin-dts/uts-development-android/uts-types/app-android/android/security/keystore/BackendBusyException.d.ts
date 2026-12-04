import Throwable from '../../../java/lang/Throwable';
import ProviderException from '../../../java/security/ProviderException';
import Class from '../../../java/lang/Class';
export default class BackendBusyException extends ProviderException {
    public static class: Class<BackendBusyException>;
    public constructor(param0: number);
    public constructor(param0: number, param1: string, param2: Throwable);
    public constructor(param0: number, param1: string);
    public getBackOffHintMillis(): number;
}
