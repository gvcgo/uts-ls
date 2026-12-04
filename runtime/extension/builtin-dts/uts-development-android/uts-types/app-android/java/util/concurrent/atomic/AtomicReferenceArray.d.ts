import Object from '../../../../java/lang/Object';
import UnaryOperator from '../../../../java/util/function/UnaryOperator';
import Class from '../../../../java/lang/Class';
import BinaryOperator from '../../../../java/util/function/BinaryOperator';
import Serializable from '../../../../java/io/Serializable';
export default class AtomicReferenceArray<E> implements Serializable {
    public static class: Class<AtomicReferenceArray<any>>;
    public constructor(param0: number);
    public constructor(param0: Object[]);
    public weakCompareAndSet(param0: number, param1: Object, param2: Object): boolean;
    public toString(): string;
    public lazySet(param0: number, param1: Object): void;
    public accumulateAndGet(param0: number, param1: Object, param2: BinaryOperator<any>): Object;
    public getAndSet(param0: number, param1: Object): Object;
    public getAndAccumulate(param0: number, param1: Object, param2: BinaryOperator<any>): Object;
    public get(param0: number): Object;
    public updateAndGet(param0: number, param1: UnaryOperator<any>): Object;
    public compareAndSet(param0: number, param1: Object, param2: Object): boolean;
    public getAndUpdate(param0: number, param1: UnaryOperator<any>): Object;
    public length(): number;
    public set(param0: number, param1: Object): void;
}
