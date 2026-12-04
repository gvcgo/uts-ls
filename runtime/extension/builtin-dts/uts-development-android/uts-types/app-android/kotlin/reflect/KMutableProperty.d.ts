import KProperty from '../../kotlin/reflect/KProperty';
import Setter from '../../kotlin/reflect/KMutableProperty/Setter';
import Class from '../../java/lang/Class';
export default interface KMutableProperty<V> extends KProperty {
    static Setter: typeof Setter;
    getSetter(): Setter<any>;
}
