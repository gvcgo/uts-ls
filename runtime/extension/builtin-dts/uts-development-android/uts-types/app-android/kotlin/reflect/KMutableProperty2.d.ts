import Setter from '../../kotlin/reflect/KMutableProperty2/Setter';
import KProperty2 from '../../kotlin/reflect/KProperty2';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMutableProperty from '../../kotlin/reflect/KMutableProperty';
export default interface KMutableProperty2<D, E, V> extends KProperty2, KMutableProperty {
    static Setter: typeof Setter;
    set(param0: Object, param1: Object, param2: Object): void;
    getSetter(): Setter<any, any, any>;
}
