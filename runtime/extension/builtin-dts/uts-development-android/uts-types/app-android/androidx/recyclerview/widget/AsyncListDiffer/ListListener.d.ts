import List from '../../../../java/util/List';
import Class from '../../../../java/lang/Class';
export default interface ListListener<T> {
    onCurrentListChanged(param0: List<any>, param1: List<any>): void;
}
