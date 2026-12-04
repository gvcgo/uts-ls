import MethodHandle from '../../../java/lang/invoke/MethodHandle';
import MethodType from '../../../java/lang/invoke/MethodType';
import CallSite from '../../../java/lang/invoke/CallSite';
import Class from '../../../java/lang/Class';
export default class ConstantCallSite extends CallSite {
    public static class: Class<ConstantCallSite>;
    public constructor(param0: MethodHandle);
    protected constructor(param0: MethodType, param1: MethodHandle);
    public dynamicInvoker(): MethodHandle;
    public getTarget(): MethodHandle;
    public setTarget(param0: MethodHandle): void;
}
