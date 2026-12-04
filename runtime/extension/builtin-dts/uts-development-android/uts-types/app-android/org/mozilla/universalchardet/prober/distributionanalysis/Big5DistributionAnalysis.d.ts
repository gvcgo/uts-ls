import Class from '../../../../../java/lang/Class';
import CharDistributionAnalysis from '../../../../../org/mozilla/universalchardet/prober/distributionanalysis/CharDistributionAnalysis';
export default class Big5DistributionAnalysis extends CharDistributionAnalysis {
    public static class: Class<Big5DistributionAnalysis>;
    public static LOWBYTE_END_2: number;
    public static LOWBYTE_END_1: number;
    public static HIGHBYTE_BEGIN: number;
    public static LOWBYTE_BEGIN_1: number;
    public static LOWBYTE_BEGIN_2: number;
    public static BIG5_TYPICAL_DISTRIBUTION_RATIO: number;
    public static HIGHBYTE_END: number;
    public constructor();
    protected getOrder(param0: number[], param1: number): number;
}
