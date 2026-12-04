import Throwable from '../../../../java/lang/Throwable';
import Class from '../../../../java/lang/Class';
export default class VcnStatusCallback {
    public static class: Class<VcnStatusCallback>;
    public constructor();
    public onGatewayConnectionError(param0: string, param1: number, param2: Throwable): void;
    public onStatusChanged(param0: number): void;
}
