import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface Filter<T> {
    accept(param0: Object): boolean;
}
