import OneDReader from '../../../../../com/dcloud/zxing2/oned/OneDReader';
import Class from '../../../../../java/lang/Class';
export default class AbstractRSSReader extends OneDReader {
    public static class: Class<AbstractRSSReader>;
    protected constructor();
    protected getEvenCounts(): number[];
    protected getOddCounts(): number[];
    protected getDataCharacterCounters(): number[];
    protected getDecodeFinderCounters(): number[];
    protected getOddRoundingErrors(): number[];
    protected getEvenRoundingErrors(): number[];
    protected static parseFinderValue(param0: number[], param1: number[][]): number;
    protected static increment(param0: number[], param1: number[]): void;
    protected static count(param0: number[]): number;
    protected static isFinderPattern(param0: number[]): boolean;
    protected static decrement(param0: number[], param1: number[]): void;
}
