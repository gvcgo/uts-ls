import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class AtomicMarkableReference<V> {
    public static class: Class<AtomicMarkableReference<any>>;
    public constructor(param0: Object, param1: boolean);
    public weakCompareAndSet(param0: Object, param1: Object, param2: boolean, param3: boolean): boolean;
    public set(param0: Object, param1: boolean): void;
    public isMarked(): boolean;
    public get(param0: boolean[]): Object;
    public attemptMark(param0: Object, param1: boolean): boolean;
    public compareAndSet(param0: Object, param1: Object, param2: boolean, param3: boolean): boolean;
    public getReference(): Object;
}
