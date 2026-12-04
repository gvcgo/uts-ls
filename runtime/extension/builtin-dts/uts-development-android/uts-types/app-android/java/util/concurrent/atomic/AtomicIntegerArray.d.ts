import IntUnaryOperator from '../../../../java/util/function/IntUnaryOperator';
import IntBinaryOperator from '../../../../java/util/function/IntBinaryOperator';
import Class from '../../../../java/lang/Class';
import Serializable from '../../../../java/io/Serializable';
export default class AtomicIntegerArray implements Serializable {
    public static class: Class<AtomicIntegerArray>;
    public constructor(param0: number);
    public constructor(param0: number[]);
    public toString(): string;
    public getAndDecrement(param0: number): number;
    public updateAndGet(param0: number, param1: IntUnaryOperator): number;
    public compareAndSet(param0: number, param1: number, param2: number): boolean;
    public getAndAdd(param0: number, param1: number): number;
    public getAndIncrement(param0: number): number;
    public getAndSet(param0: number, param1: number): number;
    public set(param0: number, param1: number): void;
    public incrementAndGet(param0: number): number;
    public accumulateAndGet(param0: number, param1: number, param2: IntBinaryOperator): number;
    public addAndGet(param0: number, param1: number): number;
    public decrementAndGet(param0: number): number;
    public get(param0: number): number;
    public lazySet(param0: number, param1: number): void;
    public weakCompareAndSet(param0: number, param1: number, param2: number): boolean;
    public getAndUpdate(param0: number, param1: IntUnaryOperator): number;
    public getAndAccumulate(param0: number, param1: number, param2: IntBinaryOperator): number;
    public length(): number;
}
