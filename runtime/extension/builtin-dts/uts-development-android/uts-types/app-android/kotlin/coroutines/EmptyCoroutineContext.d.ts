import Key from '../../kotlin/coroutines/CoroutineContext/Key';
import Function2 from '../../kotlin/jvm/functions/Function2';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
import Serializable from '../../java/io/Serializable';
import Element from '../../kotlin/coroutines/CoroutineContext/Element';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class EmptyCoroutineContext implements CoroutineContext, Serializable {
    public static class: Class<EmptyCoroutineContext>;
    public static INSTANCE: EmptyCoroutineContext;
    public static toString(): string;
    public static get<E>(param0: Key<any>): Element | undefined;
    public static plus(param0: CoroutineContext): CoroutineContext;
    public static minusKey(param0: Key<any>): CoroutineContext;
    public static fold<R>(param0: Object, param1: Function2<any>): Object;
    public static hashCode(): number;
}
