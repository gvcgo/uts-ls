import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface Pool<T, T> {
    acquire(): Object;
    release(param0: Object): boolean;
}
