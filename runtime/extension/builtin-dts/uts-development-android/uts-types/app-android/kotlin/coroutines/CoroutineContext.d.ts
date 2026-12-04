import Element from '../../kotlin/coroutines/CoroutineContext/Element';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Key from '../../kotlin/coroutines/CoroutineContext/Key';
import Function2 from '../../kotlin/jvm/functions/Function2';
import DefaultImpls from '../../kotlin/coroutines/CoroutineContext/DefaultImpls';
export default interface CoroutineContext {
    static DefaultImpls: typeof DefaultImpls;
    static Element: typeof Element;
    static Key: typeof Key;
    get<E>(param0: Key<any>): Element | undefined;
    plus(param0: CoroutineContext): CoroutineContext;
    minusKey(param0: Key<any>): CoroutineContext;
    fold<R>(param0: Object, param1: Function2<any>): Object;
}
