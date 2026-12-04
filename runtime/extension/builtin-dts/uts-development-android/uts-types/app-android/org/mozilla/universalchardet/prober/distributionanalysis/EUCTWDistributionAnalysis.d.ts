import Class from '../../../../../java/lang/Class';
import CharDistributionAnalysis from '../../../../../org/mozilla/universalchardet/prober/distributionanalysis/CharDistributionAnalysis';
export default class EUCTWDistributionAnalysis extends CharDistributionAnalysis {
    public static class: Class<EUCTWDistributionAnalysis>;
    public static HIGHBYTE_BEGIN: number;
    public static EUCTW_TYPICAL_DISTRIBUTION_RATIO: number;
    public static LOWBYTE_BEGIN: number;
    public static LOWBYTE_END: number;
    public static HIGHBYTE_END: number;
    public constructor();
    protected getOrder(param0: number[], param1: number): number;
}
