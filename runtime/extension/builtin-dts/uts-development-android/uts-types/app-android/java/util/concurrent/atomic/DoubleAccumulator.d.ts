import DoubleBinaryOperator from '../../../../java/util/function/DoubleBinaryOperator';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
import Serializable from '../../../../java/io/Serializable';
export default class DoubleAccumulator extends Number implements Serializable {
    public static class: Class<DoubleAccumulator>;
    public constructor(param0: DoubleBinaryOperator, param1: number);
    public getThenReset(): number;
    public toString(): string;
    public doubleValue(): number;
    public intValue(): number;
    public reset(): void;
    public accumulate(param0: number): void;
    public longValue(): number;
    public floatValue(): number;
    public get(): number;
}
