import Iterator from '../../../java/util/Iterator';
import Collection from '../../../java/util/Collection';
import Entry from '../../../java/util/Map/Entry';
import AbstractMapBuilderEntrySet from '../../../kotlin/collections/builders/AbstractMapBuilderEntrySet';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import MapBuilder from '../../../kotlin/collections/builders/MapBuilder';
export default class MapBuilderEntries<K, V> extends AbstractMapBuilderEntrySet {
    public static class: Class<MapBuilderEntries<any, any>>;
    public constructor(param0: MapBuilder<any, any>);
    public iterator(): Iterator<any>;
    public remove(param0: Object): boolean;
    public removeAll(param0: Collection<any>): boolean;
    public isEmpty(): boolean;
    public containsAll(param0: Collection<any>): boolean;
    public remove(param0: Entry<any, any>): boolean;
    public containsEntry(param0: Entry<any, any>): boolean;
    public add(param0: Entry<any, any>): boolean;
    public getSize(): number;
    public add(param0: Object): boolean;
    public addAll(param0: Collection<any>): boolean;
    public clear(): void;
    public retainAll(param0: Collection<any>): boolean;
    public getBacking(): MapBuilder<any, any>;
}
