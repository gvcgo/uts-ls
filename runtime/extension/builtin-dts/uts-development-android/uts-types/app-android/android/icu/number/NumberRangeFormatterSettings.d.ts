import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import { RangeIdentityFallback } from '../../../android/icu/number/NumberRangeFormatter/RangeIdentityFallback';
import UnlocalizedNumberFormatter from '../../../android/icu/number/UnlocalizedNumberFormatter';
import { RangeCollapse } from '../../../android/icu/number/NumberRangeFormatter/RangeCollapse';
export default class NumberRangeFormatterSettings<T> {
    public static class: Class<NumberRangeFormatterSettings<any>>;
    public constructor();
    public identityFallback(param0: RangeIdentityFallback): NumberRangeFormatterSettings<any>;
    public equals(param0: Object): boolean;
    public numberFormatterFirst(param0: UnlocalizedNumberFormatter): NumberRangeFormatterSettings<any>;
    public collapse(param0: RangeCollapse): NumberRangeFormatterSettings<any>;
    public numberFormatterBoth(param0: UnlocalizedNumberFormatter): NumberRangeFormatterSettings<any>;
    public numberFormatterSecond(param0: UnlocalizedNumberFormatter): NumberRangeFormatterSettings<any>;
    public hashCode(): number;
}
