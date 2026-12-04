import KProperty from '../../kotlin/reflect/KProperty';
import Getter from '../../kotlin/reflect/KProperty0/Getter';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Function0 from '../../kotlin/jvm/functions/Function0';
export default interface KProperty0<V> extends KProperty, Function0 {
    static Getter: typeof Getter;
    getGetter(): Getter<any>;
    get(): Object;
    getDelegate(): Object | undefined;
}
