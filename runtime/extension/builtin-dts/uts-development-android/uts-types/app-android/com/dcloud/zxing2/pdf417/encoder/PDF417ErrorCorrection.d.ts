import CharSequence from '../../../../../java/lang/CharSequence';
import Class from '../../../../../java/lang/Class';
export default class PDF417ErrorCorrection {
    public static class: Class<PDF417ErrorCorrection>;
    public static generateErrorCorrection(param0: CharSequence, param1: number): string;
    public static getErrorCorrectionCodewordCount(param0: number): number;
    public static getRecommendedMinimumErrorCorrectionLevel(param0: number): number;
}
