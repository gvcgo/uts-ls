import Class from '../../java/lang/Class';
import DoubleConsumer from '../../java/util/function/DoubleConsumer';
export default class DoubleSummaryStatistics implements DoubleConsumer {
    public static class: Class<DoubleSummaryStatistics>;
    public constructor();
    public toString(): string;
    public combine(param0: DoubleSummaryStatistics): void;
    public getMin(): number;
    public getCount(): number;
    public accept(param0: number): void;
    public getAverage(): number;
    public getSum(): number;
    public getMax(): number;
}
