import Element from '../../../../kotlin/coroutines/CoroutineContext/Element';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Key from '../../../../kotlin/coroutines/CoroutineContext/Key';
import Function2 from '../../../../kotlin/jvm/functions/Function2';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default class DefaultImpls {
    public static class: Class<DefaultImpls>;
    public static minusKey(param0: Element, param1: Key<any>): CoroutineContext;
    public static fold<R>(param0: Element, param1: Object, param2: Function2<any>): Object;
    public static plus(param0: Element, param1: CoroutineContext): CoroutineContext;
    public static get<E>(param0: Element, param1: Key<any>): Element | undefined;
}
