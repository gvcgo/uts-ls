import ThreadLocal from '../../../java/lang/ThreadLocal';
import ThreadContextElement from '../../../kotlinx/coroutines/ThreadContextElement';
import Element from '../../../kotlin/coroutines/CoroutineContext/Element';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Key from '../../../kotlin/coroutines/CoroutineContext/Key';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class ThreadLocalElement<T> implements ThreadContextElement {
    public static class: Class<ThreadLocalElement<any>>;
    public constructor(param0: Object, param1: ThreadLocal<any>);
    public toString(): string;
    public get<E>(param0: Key<any>): Element | undefined;
    public restoreThreadContext(param0: CoroutineContext, param1: Object): void;
    public updateThreadContext(param0: CoroutineContext): Object;
    public plus(param0: CoroutineContext): CoroutineContext;
    public getKey(): Key<any>;
    public minusKey(param0: Key<any>): CoroutineContext;
    public fold<R>(param0: Object, param1: Function2<any>): Object;
}
