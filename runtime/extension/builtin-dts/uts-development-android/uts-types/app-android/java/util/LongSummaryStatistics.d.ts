import IntConsumer from '../../java/util/function/IntConsumer';
import Class from '../../java/lang/Class';
import LongConsumer from '../../java/util/function/LongConsumer';
export default class LongSummaryStatistics implements LongConsumer, IntConsumer {
    public static class: Class<LongSummaryStatistics>;
    public constructor();
    public getMax(): number;
    public accept(param0: number): void;
    public toString(): string;
    public getSum(): number;
    public accept(param0: number): void;
    public getCount(): number;
    public getMin(): number;
    public getAverage(): number;
    public combine(param0: LongSummaryStatistics): void;
}
