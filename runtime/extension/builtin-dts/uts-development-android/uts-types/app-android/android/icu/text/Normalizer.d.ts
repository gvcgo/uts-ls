import Cloneable from '../../../java/lang/Cloneable';
import QuickCheckResult from '../../../android/icu/text/Normalizer/QuickCheckResult';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Normalizer implements Cloneable {
    public static class: Class<Normalizer>;
    public static COMPARE_CODE_POINT_ORDER: number;
    public static COMPARE_IGNORE_CASE: number;
    public static INPUT_IS_FCD: number;
    public static NO: QuickCheckResult;
    public static MAYBE: QuickCheckResult;
    public static YES: QuickCheckResult;
    public static FOLD_CASE_EXCLUDE_SPECIAL_I: number;
    public static FOLD_CASE_DEFAULT: number;
    static QuickCheckResult: typeof QuickCheckResult;
    public constructor();
    public clone(): Object;
    public static compare(param0: string[], param1: number, param2: number, param3: string[], param4: number, param5: number, param6: number): number;
    public static compare(param0: number, param1: number, param2: number): number;
    public static compare(param0: string, param1: string, param2: number): number;
    public static compare(param0: string[], param1: string[], param2: number): number;
    public static compare(param0: number, param1: string, param2: number): number;
}
