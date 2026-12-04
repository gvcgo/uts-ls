import LongBinaryOperator from '../../../../java/util/function/LongBinaryOperator';
import LongUnaryOperator from '../../../../java/util/function/LongUnaryOperator';
import Class from '../../../../java/lang/Class';
import Serializable from '../../../../java/io/Serializable';
export default class AtomicLongArray implements Serializable {
    public static class: Class<AtomicLongArray>;
    public constructor(param0: number);
    public constructor(param0: number[]);
    public getAndAdd(param0: number, param1: number): number;
    public toString(): string;
    public getAndAccumulate(param0: number, param1: number, param2: LongBinaryOperator): number;
    public compareAndSet(param0: number, param1: number, param2: number): boolean;
    public getAndDecrement(param0: number): number;
    public getAndIncrement(param0: number): number;
    public set(param0: number, param1: number): void;
    public getAndUpdate(param0: number, param1: LongUnaryOperator): number;
    public getAndSet(param0: number, param1: number): number;
    public incrementAndGet(param0: number): number;
    public get(param0: number): number;
    public lazySet(param0: number, param1: number): void;
    public weakCompareAndSet(param0: number, param1: number, param2: number): boolean;
    public decrementAndGet(param0: number): number;
    public addAndGet(param0: number, param1: number): number;
    public accumulateAndGet(param0: number, param1: number, param2: LongBinaryOperator): number;
    public updateAndGet(param0: number, param1: LongUnaryOperator): number;
    public length(): number;
}
