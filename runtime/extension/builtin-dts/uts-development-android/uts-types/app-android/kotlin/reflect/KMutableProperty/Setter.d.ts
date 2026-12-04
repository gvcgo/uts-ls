import KFunction from '../../../kotlin/reflect/KFunction';
import Class from '../../../java/lang/Class';
import Accessor from '../../../kotlin/reflect/KProperty/Accessor';
export default interface Setter<V> extends Accessor, KFunction {
}
