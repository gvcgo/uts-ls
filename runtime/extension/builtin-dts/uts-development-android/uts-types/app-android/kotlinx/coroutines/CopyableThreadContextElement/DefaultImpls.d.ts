import Element from '../../../kotlin/coroutines/CoroutineContext/Element';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Key from '../../../kotlin/coroutines/CoroutineContext/Key';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import CopyableThreadContextElement from '../../../kotlinx/coroutines/CopyableThreadContextElement';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class DefaultImpls {
    public static class: Class<DefaultImpls>;
    public static plus<S>(param0: CopyableThreadContextElement<any>, param1: CoroutineContext): CoroutineContext;
    public static minusKey<S>(param0: CopyableThreadContextElement<any>, param1: Key<any>): CoroutineContext;
    public static fold<S, R>(param0: CopyableThreadContextElement<any>, param1: Object, param2: Function2<any>): Object;
    public static get<S, E>(param0: CopyableThreadContextElement<any>, param1: Key<any>): Element | undefined;
}
