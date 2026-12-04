import List from '../../../java/util/List';
import MethodType from '../../../java/lang/invoke/MethodType';
import Class from '../../../java/lang/Class';
import Object from '../../../java/lang/Object';
export default class MethodHandle {
    public static class: Class<MethodHandle>;
    public constructor();
    public asSpreader(param0: Class<any>, param1: number): MethodHandle;
    public invokeExact(param0: Object[]): Object;
    public asFixedArity(): MethodHandle;
    public toString(): string;
    public invoke(param0: Object[]): Object;
    public asType(param0: MethodType): MethodHandle;
    public asCollector(param0: Class<any>, param1: number): MethodHandle;
    public invokeWithArguments(param0: List<any>): Object;
    public type(): MethodType;
    public asVarargsCollector(param0: Class<any>): MethodHandle;
    public isVarargsCollector(): boolean;
    public bindTo(param0: Object): MethodHandle;
    public invokeWithArguments(param0: Object[]): Object;
}
