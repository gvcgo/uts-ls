import Function from '../../../../com/alibaba/fastjson/util/Function';
import BiFunction from '../../../../com/alibaba/fastjson/util/BiFunction';
import Object from '../../../../java/lang/Object';
import Callable from '../../../../java/util/concurrent/Callable';
import Class from '../../../../java/lang/Class';
export default class ModuleUtil {
    public static class: Class<ModuleUtil>;
    public constructor();
    public static callWhenHasJavaSql<G, T>(param0: Function<any, any>, param1: Object): Object;
    public static callWhenHasJavaSql<T>(param0: Callable<any>): Object;
    public static callWhenHasJavaSql<T, U, R>(param0: BiFunction<any, any, any>, param1: Object, param2: Object): Object;
}
