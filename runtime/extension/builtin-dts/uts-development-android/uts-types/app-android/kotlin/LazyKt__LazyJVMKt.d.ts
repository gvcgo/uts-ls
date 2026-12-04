import { LazyThreadSafetyMode } from '../kotlin/LazyThreadSafetyMode';
import WhenMappings from '../kotlin/LazyKt__LazyJVMKt/WhenMappings';
import Object from '../java/lang/Object';
import Class from '../java/lang/Class';
import Function0 from '../kotlin/jvm/functions/Function0';
import Lazy from '../kotlin/Lazy';
export default class LazyKt__LazyJVMKt {
    public static class: Class<LazyKt__LazyJVMKt>;
    static WhenMappings: typeof WhenMappings;
    public constructor();
    public static lazy<T>(param0: Object | undefined, param1: Function0<any>): Lazy<any>;
    public static lazy<T>(param0: Function0<any>): Lazy<any>;
    public static lazy<T>(param0: LazyThreadSafetyMode, param1: Function0<any>): Lazy<any>;
}
