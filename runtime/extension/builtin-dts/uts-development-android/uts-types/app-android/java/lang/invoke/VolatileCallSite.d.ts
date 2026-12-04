import MethodHandle from '../../../java/lang/invoke/MethodHandle';
import MethodType from '../../../java/lang/invoke/MethodType';
import CallSite from '../../../java/lang/invoke/CallSite';
import Class from '../../../java/lang/Class';
export default class VolatileCallSite extends CallSite {
    public static class: Class<VolatileCallSite>;
    public constructor(param0: MethodType);
    public constructor(param0: MethodHandle);
    public dynamicInvoker(): MethodHandle;
    public getTarget(): MethodHandle;
    public setTarget(param0: MethodHandle): void;
}
