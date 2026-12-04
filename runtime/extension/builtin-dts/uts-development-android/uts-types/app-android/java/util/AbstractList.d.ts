import List from '../../java/util/List';
import AbstractCollection from '../../java/util/AbstractCollection';
import Iterator from '../../java/util/Iterator';
import ListIterator from '../../java/util/ListIterator';
import Collection from '../../java/util/Collection';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class AbstractList<E> extends AbstractCollection implements List {
    public static class: Class<AbstractList<any>>;
    protected modCount: number;
    protected constructor();
    public iterator(): Iterator<any>;
    public equals(param0: Object): boolean;
    public listIterator(): ListIterator<any>;
    public listIterator(param0: number): ListIterator<any>;
    public add(param0: number, param1: Object): void;
    protected removeRange(param0: number, param1: number): void;
    public add(param0: Object): boolean;
    public set(param0: number, param1: Object): Object;
    public indexOf(param0: Object): number;
    public subList(param0: number, param1: number): List<any>;
    public lastIndexOf(param0: Object): number;
    public clear(): void;
    public get(param0: number): Object;
    public remove(param0: number): Object;
    public addAll(param0: number, param1: Collection<any>): boolean;
    public hashCode(): number;
}
