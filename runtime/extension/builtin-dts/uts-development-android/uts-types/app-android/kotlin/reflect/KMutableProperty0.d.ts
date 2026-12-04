import Setter from '../../kotlin/reflect/KMutableProperty0/Setter';
import KProperty0 from '../../kotlin/reflect/KProperty0';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMutableProperty from '../../kotlin/reflect/KMutableProperty';
export default interface KMutableProperty0<V> extends KProperty0, KMutableProperty {
    static Setter: typeof Setter;
    getSetter(): Setter<any>;
    set(param0: Object): void;
}
