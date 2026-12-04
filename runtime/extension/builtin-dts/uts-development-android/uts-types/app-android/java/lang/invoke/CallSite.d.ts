import MethodHandle from '../../../java/lang/invoke/MethodHandle';
import MethodType from '../../../java/lang/invoke/MethodType';
import Class from '../../../java/lang/Class';
export default class CallSite {
    public static class: Class<CallSite>;
    public constructor();
    public dynamicInvoker(): MethodHandle;
    public getTarget(): MethodHandle;
    public setTarget(param0: MethodHandle): void;
    public type(): MethodType;
}
