import Collection from '../../java/util/Collection';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface Queue<E> extends Collection {
    element(): Object;
    add(param0: Object): boolean;
    remove(): Object;
    offer(param0: Object): boolean;
    peek(): Object;
    poll(): Object;
}
