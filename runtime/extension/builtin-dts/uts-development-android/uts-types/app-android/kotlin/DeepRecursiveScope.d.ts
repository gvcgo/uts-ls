import Void from '../java/lang/Void';
import Continuation from '../kotlin/coroutines/Continuation';
import DeepRecursiveFunction from '../kotlin/DeepRecursiveFunction';
import DefaultConstructorMarker from '../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../java/lang/Object';
import Class from '../java/lang/Class';
export default class DeepRecursiveScope<T, R> {
    public static class: Class<DeepRecursiveScope<any, any>>;
    public constructor(param0: DefaultConstructorMarker);
    public callRecursive(param0: Object, param1: Continuation<any>): Object | undefined;
    public invoke(param0: DeepRecursiveFunction<any, any>, param1: Object | undefined): Void;
    public callRecursive<U, S>(param0: DeepRecursiveFunction<any, any>, param1: Object, param2: Continuation<any>): Object | undefined;
}
