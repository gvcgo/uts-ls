import RandomAccess from '../../java/util/RandomAccess';
import Iterator from '../../java/util/Iterator';
import AbstractList from '../../kotlin/collections/AbstractList';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class RingBuffer<T> extends AbstractList implements RandomAccess {
    public static class: Class<RingBuffer<any>>;
    public constructor(param0: number);
    public constructor(param0: Object[], param1: number);
    public iterator(): Iterator<any>;
    public expanded(param0: number): RingBuffer<any>;
    public toArray<T>(param0: Object[]): Object[];
    public getSize(): number;
    public removeFirst(param0: number): void;
    public add(param0: Object): void;
    public get(param0: number): Object;
    public toArray(): Object[];
    public isFull(): boolean;
}
