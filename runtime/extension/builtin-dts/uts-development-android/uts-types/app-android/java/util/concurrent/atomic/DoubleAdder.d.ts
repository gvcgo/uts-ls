import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
import Serializable from '../../../../java/io/Serializable';
export default class DoubleAdder extends Number implements Serializable {
    public static class: Class<DoubleAdder>;
    public constructor();
    public toString(): string;
    public sumThenReset(): number;
    public doubleValue(): number;
    public add(param0: number): void;
    public sum(): number;
    public intValue(): number;
    public reset(): void;
    public longValue(): number;
    public floatValue(): number;
}
