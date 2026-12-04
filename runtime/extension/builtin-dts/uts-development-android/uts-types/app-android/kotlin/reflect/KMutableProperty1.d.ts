import Setter from '../../kotlin/reflect/KMutableProperty1/Setter';
import KProperty1 from '../../kotlin/reflect/KProperty1';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMutableProperty from '../../kotlin/reflect/KMutableProperty';
export default interface KMutableProperty1<T, V> extends KProperty1, KMutableProperty {
    static Setter: typeof Setter;
    set(param0: Object, param1: Object): void;
    getSetter(): Setter<any, any>;
}
