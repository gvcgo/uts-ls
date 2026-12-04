import LongBinaryOperator from '../../../../java/util/function/LongBinaryOperator';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
import Serializable from '../../../../java/io/Serializable';
export default class LongAccumulator extends Number implements Serializable {
    public static class: Class<LongAccumulator>;
    public constructor(param0: LongBinaryOperator, param1: number);
    public get(): number;
    public toString(): string;
    public accumulate(param0: number): void;
    public doubleValue(): number;
    public intValue(): number;
    public reset(): void;
    public getThenReset(): number;
    public longValue(): number;
    public floatValue(): number;
}
