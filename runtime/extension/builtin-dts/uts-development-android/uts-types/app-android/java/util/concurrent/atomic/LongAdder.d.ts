import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
import Serializable from '../../../../java/io/Serializable';
export default class LongAdder extends Number implements Serializable {
    public static class: Class<LongAdder>;
    public constructor();
    public toString(): string;
    public doubleValue(): number;
    public decrement(): void;
    public add(param0: number): void;
    public intValue(): number;
    public reset(): void;
    public longValue(): number;
    public floatValue(): number;
    public sumThenReset(): number;
    public increment(): void;
    public sum(): number;
}
