import JISDistributionAnalysis from '../../../../../org/mozilla/universalchardet/prober/distributionanalysis/JISDistributionAnalysis';
import Class from '../../../../../java/lang/Class';
export default class EUCJPDistributionAnalysis extends JISDistributionAnalysis {
    public static class: Class<EUCJPDistributionAnalysis>;
    public static HIGHBYTE_BEGIN: number;
    public static LOWBYTE_BEGIN: number;
    public static LOWBYTE_END: number;
    public static HIGHBYTE_END: number;
    public constructor();
    protected getOrder(param0: number[], param1: number): number;
}
