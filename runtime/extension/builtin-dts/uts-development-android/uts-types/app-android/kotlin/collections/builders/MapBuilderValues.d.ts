import KMutableCollection from '../../../kotlin/jvm/internal/markers/KMutableCollection';
import AbstractMutableCollection from '../../../kotlin/collections/AbstractMutableCollection';
import Iterator from '../../../java/util/Iterator';
import Collection from '../../../java/util/Collection';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import MapBuilder from '../../../kotlin/collections/builders/MapBuilder';
export default class MapBuilderValues<V> extends AbstractMutableCollection implements Collection, KMutableCollection {
    public static class: Class<MapBuilderValues<any>>;
    public constructor(param0: MapBuilder<any, any>);
    public contains(param0: Object): boolean;
    public iterator(): Iterator<any>;
    public remove(param0: Object): boolean;
    public removeAll(param0: Collection<any>): boolean;
    public isEmpty(): boolean;
    public getSize(): number;
    public add(param0: Object): boolean;
    public addAll(param0: Collection<any>): boolean;
    public clear(): void;
    public retainAll(param0: Collection<any>): boolean;
    public getBacking(): MapBuilder<any, any>;
}
