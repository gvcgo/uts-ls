import Continuation from '../kotlin/coroutines/Continuation';
import DeepRecursiveFunction from '../kotlin/DeepRecursiveFunction';
import Function3 from '../kotlin/jvm/functions/Function3';
import Object from '../java/lang/Object';
import Class from '../java/lang/Class';
import DeepRecursiveScope from '../kotlin/DeepRecursiveScope';
import CoroutineContext from '../kotlin/coroutines/CoroutineContext';
export default class DeepRecursiveScopeImpl<T, R> extends DeepRecursiveScope implements Continuation {
    public static class: Class<DeepRecursiveScopeImpl<any, any>>;
    public constructor(param0: Function3<any>, param1: Object);
    public callRecursive(param0: Object, param1: Continuation<any>): Object | undefined;
    public getContext(): CoroutineContext;
    public resumeWith(param0: Object): void;
    public callRecursive<U, S>(param0: DeepRecursiveFunction<any, any>, param1: Object, param2: Continuation<any>): Object | undefined;
    public runCallLoop(): Object;
}
