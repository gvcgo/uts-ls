import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class CircularArray<E> {
    public static class: Class<CircularArray<any>>;
    public constructor(param0: number);
    public constructor();
    public popFirst(): Object;
    public getFirst(): Object;
    public popLast(): Object;
    public isEmpty(): boolean;
    public addFirst(param0: Object): void;
    public removeFromStart(param0: number): void;
    public addLast(param0: Object): void;
    public removeFromEnd(param0: number): void;
    public getLast(): Object;
    public size(): number;
    public clear(): void;
    public get(param0: number): Object;
}
