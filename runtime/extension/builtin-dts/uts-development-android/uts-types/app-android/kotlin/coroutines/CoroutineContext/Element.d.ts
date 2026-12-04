import DefaultImpls from '../../../kotlin/coroutines/CoroutineContext/Element/DefaultImpls';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Key from '../../../kotlin/coroutines/CoroutineContext/Key';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default interface Element extends CoroutineContext {
    static DefaultImpls: typeof DefaultImpls;
    get<E>(param0: Key<any>): Element | undefined;
    getKey(): Key<any>;
    minusKey(param0: Key<any>): CoroutineContext;
    fold<R>(param0: Object, param1: Function2<any>): Object;
}
