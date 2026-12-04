import Cloneable from '../../java/lang/Cloneable';
import Iterator from '../../java/util/Iterator';
import Collection from '../../java/util/Collection';
import AbstractSet from '../../java/util/AbstractSet';
import Set from '../../java/util/Set';
import Serializable from '../../java/io/Serializable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Spliterator from '../../java/util/Spliterator';
export default class HashSet<E> extends AbstractSet implements Set, Cloneable, Serializable {
    public static class: Class<HashSet<any>>;
    public constructor(param0: number);
    public constructor(param0: Collection<any>);
    public constructor(param0: number, param1: number);
    public constructor();
    public contains(param0: Object): boolean;
    public iterator(): Iterator<any>;
    public remove(param0: Object): boolean;
    public isEmpty(): boolean;
    public spliterator(): Spliterator<any>;
    public add(param0: Object): boolean;
    public size(): number;
    public clone(): Object;
    public clear(): void;
}
