import Function2 from '../../kotlin/jvm/functions/Function2';
import Key from '../../kotlin/coroutines/CoroutineContext/Key';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
import Serializable from '../../java/io/Serializable';
import Element from '../../kotlin/coroutines/CoroutineContext/Element';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class CombinedContext implements CoroutineContext, Serializable {
    public static class: Class<CombinedContext>;
    public constructor(param0: CoroutineContext, param1: Element);
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public plus(param0: CoroutineContext): CoroutineContext;
    public fold<R>(param0: Object, param1: Function2<any>): Object;
    public get<E>(param0: Key<any>): Element | undefined;
    public minusKey(param0: Key<any>): CoroutineContext;
    public hashCode(): number;
}
