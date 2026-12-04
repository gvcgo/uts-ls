import Order from '../../../../../org/mozilla/universalchardet/prober/contextanalysis/JapaneseContextAnalysis/Order';
import Class from '../../../../../java/lang/Class';
export default class JapaneseContextAnalysis {
    public static class: Class<JapaneseContextAnalysis>;
    public static ENOUGH_REL_THRESHOLD: number;
    public static NUM_OF_CATEGORY: number;
    public static DONT_KNOW: number;
    public static MAX_REL_THRESHOLD: number;
    public static MINIMUM_DATA_THRESHOLD: number;
    static Order: typeof Order;
    public constructor();
    protected getOrder(param0: Order, param1: number[], param2: number): void;
    public handleOneChar(param0: number[], param1: number, param2: number): void;
    public getConfidence(): number;
    protected getOrder(param0: number[], param1: number): number;
    public setOption(): void;
    public handleData(param0: number[], param1: number, param2: number): void;
    public reset(): void;
    public gotEnoughData(): boolean;
}
