import IntConsumer from '../../java/util/function/IntConsumer';
import Class from '../../java/lang/Class';
export default class IntSummaryStatistics implements IntConsumer {
    public static class: Class<IntSummaryStatistics>;
    public constructor();
    public toString(): string;
    public getMin(): number;
    public getMax(): number;
    public combine(param0: IntSummaryStatistics): void;
    public getSum(): number;
    public accept(param0: number): void;
    public getCount(): number;
    public getAverage(): number;
}
