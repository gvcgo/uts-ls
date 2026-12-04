import KProperty from '../../kotlin/reflect/KProperty';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface ReadOnlyProperty<T, V> {
    getValue(param0: Object, param1: KProperty<any>): Object;
}
