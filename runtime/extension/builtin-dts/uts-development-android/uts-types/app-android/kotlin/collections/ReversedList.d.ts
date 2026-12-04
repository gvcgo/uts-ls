import List from '../../java/util/List';
import AbstractMutableList from '../../kotlin/collections/AbstractMutableList';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class ReversedList<T> extends AbstractMutableList {
    public static class: Class<ReversedList<any>>;
    public constructor(param0: List<any>);
    public getSize(): number;
    public removeAt(param0: number): Object;
    public set(param0: number, param1: Object): Object;
    public add(param0: Object): boolean;
    public clear(): void;
    public get(param0: number): Object;
    public add(param0: number, param1: Object): void;
}
