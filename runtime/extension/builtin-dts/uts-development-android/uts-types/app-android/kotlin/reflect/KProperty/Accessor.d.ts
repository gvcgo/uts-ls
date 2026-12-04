import KProperty from '../../../kotlin/reflect/KProperty';
import Class from '../../../java/lang/Class';
export default interface Accessor<V> {
    getProperty(): KProperty<any>;
}
