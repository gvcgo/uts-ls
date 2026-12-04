import KProperty from '../../kotlin/reflect/KProperty';
import ReadOnlyProperty from '../../kotlin/properties/ReadOnlyProperty';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface ReadWriteProperty<T, V> extends ReadOnlyProperty {
    getValue(param0: Object, param1: KProperty<any>): Object;
    setValue(param0: Object, param1: KProperty<any>, param2: Object): void;
}
