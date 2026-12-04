import Iterator from '../../../java/util/Iterator';
import Collection from '../../../java/util/Collection';
import AbstractQueue from '../../../java/util/AbstractQueue';
import Serializable from '../../../java/io/Serializable';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Queue from '../../../java/util/Queue';
import Spliterator from '../../../java/util/Spliterator';
export default class ConcurrentLinkedQueue<E> extends AbstractQueue implements Queue, Serializable {
    public static class: Class<ConcurrentLinkedQueue<any>>;
    public constructor(param0: Collection<any>);
    public constructor();
    public contains(param0: Object): boolean;
    public toString(): string;
    public iterator(): Iterator<any>;
    public remove(param0: Object): boolean;
    public toArray<T>(param0: Object[]): Object[];
    public offer(param0: Object): boolean;
    public isEmpty(): boolean;
    public peek(): Object;
    public spliterator(): Spliterator<any>;
    public add(param0: Object): boolean;
    public size(): number;
    public addAll(param0: Collection<any>): boolean;
    public toArray(): Object[];
    public poll(): Object;
}
