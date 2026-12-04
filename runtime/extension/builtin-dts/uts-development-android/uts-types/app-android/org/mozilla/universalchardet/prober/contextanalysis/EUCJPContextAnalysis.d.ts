import Order from '../../../../../org/mozilla/universalchardet/prober/contextanalysis/JapaneseContextAnalysis/Order';
import Class from '../../../../../java/lang/Class';
import JapaneseContextAnalysis from '../../../../../org/mozilla/universalchardet/prober/contextanalysis/JapaneseContextAnalysis';
export default class EUCJPContextAnalysis extends JapaneseContextAnalysis {
    public static class: Class<EUCJPContextAnalysis>;
    public static HIRAGANA_LOWBYTE_BEGIN: number;
    public static FIRSTPLANE_HIGHBYTE_BEGIN: number;
    public static FIRSTPLANE_HIGHBYTE_END: number;
    public static SINGLE_SHIFT_3: number;
    public static SINGLE_SHIFT_2: number;
    public static HIRAGANA_LOWBYTE_END: number;
    public static HIRAGANA_HIGHBYTE: number;
    public constructor();
    protected getOrder(param0: Order, param1: number[], param2: number): void;
    protected getOrder(param0: number[], param1: number): number;
}
