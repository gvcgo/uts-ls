import RandomAccess from '../../java/util/RandomAccess';
import List from '../../java/util/List';
import AbstractList from '../../kotlin/collections/AbstractList';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class MovingSubList<E> extends AbstractList implements RandomAccess {
    public static class: Class<MovingSubList<any>>;
    public constructor(param0: List<any>);
    public getSize(): number;
    public move(param0: number, param1: number): void;
    public get(param0: number): Object;
}
