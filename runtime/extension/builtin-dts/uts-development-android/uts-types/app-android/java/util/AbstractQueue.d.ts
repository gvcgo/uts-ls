import AbstractCollection from '../../java/util/AbstractCollection';
import Collection from '../../java/util/Collection';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Queue from '../../java/util/Queue';
export default class AbstractQueue<E> extends AbstractCollection implements Queue {
    public static class: Class<AbstractQueue<any>>;
    protected constructor();
    public element(): Object;
    public add(param0: Object): boolean;
    public remove(): Object;
    public addAll(param0: Collection<any>): boolean;
    public clear(): void;
}
