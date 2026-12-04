import Class from '../../../../../java/lang/Class';
export default class CharDistributionAnalysis {
    public static class: Class<CharDistributionAnalysis>;
    protected typicalDistributionRatio: number;
    protected charToFreqOrder: number[];
    public static SURE_YES: number;
    public static SURE_NO: number;
    public static ENOUGH_DATA_THRESHOLD: number;
    public static MINIMUM_DATA_THRESHOLD: number;
    public constructor();
    public handleOneChar(param0: number[], param1: number, param2: number): void;
    public getConfidence(): number;
    protected getOrder(param0: number[], param1: number): number;
    public setOption(): void;
    public handleData(param0: number[], param1: number, param2: number): void;
    public reset(): void;
    public gotEnoughData(): boolean;
}
