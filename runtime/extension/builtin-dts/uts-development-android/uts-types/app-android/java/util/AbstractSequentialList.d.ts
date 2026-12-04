import Iterator from '../../java/util/Iterator';
import ListIterator from '../../java/util/ListIterator';
import Collection from '../../java/util/Collection';
import AbstractList from '../../java/util/AbstractList';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class AbstractSequentialList<E> extends AbstractList {
    public static class: Class<AbstractSequentialList<any>>;
    protected constructor();
    public iterator(): Iterator<any>;
    public set(param0: number, param1: Object): Object;
    public add(param0: Object): boolean;
    public listIterator(): ListIterator<any>;
    public listIterator(param0: number): ListIterator<any>;
    public get(param0: number): Object;
    public remove(param0: number): Object;
    public addAll(param0: number, param1: Collection<any>): boolean;
    public add(param0: number, param1: Object): void;
}
