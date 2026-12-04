import Order from '../../../../../org/mozilla/universalchardet/prober/contextanalysis/JapaneseContextAnalysis/Order';
import Class from '../../../../../java/lang/Class';
import JapaneseContextAnalysis from '../../../../../org/mozilla/universalchardet/prober/contextanalysis/JapaneseContextAnalysis';
export default class SJISContextAnalysis extends JapaneseContextAnalysis {
    public static class: Class<SJISContextAnalysis>;
    public static HIGHBYTE_END_1: number;
    public static HIRAGANA_LOWBYTE_BEGIN: number;
    public static HIGHBYTE_BEGIN_2: number;
    public static HIGHBYTE_END_2: number;
    public static HIGHBYTE_BEGIN_1: number;
    public static HIRAGANA_LOWBYTE_END: number;
    public static HIRAGANA_HIGHBYTE: number;
    public constructor();
    protected getOrder(param0: Order, param1: number[], param2: number): void;
    protected getOrder(param0: number[], param1: number): number;
}
