import Cloneable from '../../../java/lang/Cloneable';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface Freezable<T> extends Cloneable {
    cloneAsThawed(): Object;
    freeze(): Object;
    isFrozen(): boolean;
}
