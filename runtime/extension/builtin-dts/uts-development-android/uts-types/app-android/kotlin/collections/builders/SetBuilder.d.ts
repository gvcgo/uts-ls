import Iterator from '../../../java/util/Iterator';
import Collection from '../../../java/util/Collection';
import AbstractMutableSet from '../../../kotlin/collections/AbstractMutableSet';
import Set from '../../../java/util/Set';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import MapBuilder from '../../../kotlin/collections/builders/MapBuilder';
import KMutableSet from '../../../kotlin/jvm/internal/markers/KMutableSet';
import Serializable from '../../../java/io/Serializable';
export default class SetBuilder<E> extends AbstractMutableSet implements Set, Serializable, KMutableSet {
    public static class: Class<SetBuilder<any>>;
    public constructor(param0: number);
    public constructor(param0: MapBuilder<any, any>);
    public constructor();
    public contains(param0: Object): boolean;
    public iterator(): Iterator<any>;
    public remove(param0: Object): boolean;
    public removeAll(param0: Collection<any>): boolean;
    public build(): Set<any>;
    public isEmpty(): boolean;
    public getSize(): number;
    public add(param0: Object): boolean;
    public addAll(param0: Collection<any>): boolean;
    public clear(): void;
    public retainAll(param0: Collection<any>): boolean;
}
