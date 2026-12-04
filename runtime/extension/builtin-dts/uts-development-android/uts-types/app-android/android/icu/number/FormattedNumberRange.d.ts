import FormattedValue from '../../../android/icu/text/FormattedValue';
import CharSequence from '../../../java/lang/CharSequence';
import Appendable from '../../../java/lang/Appendable';
import ConstrainedFieldPosition from '../../../android/icu/text/ConstrainedFieldPosition';
import BigDecimal from '../../../java/math/BigDecimal';
import { RangeIdentityResult } from '../../../android/icu/number/NumberRangeFormatter/RangeIdentityResult';
import AttributedCharacterIterator from '../../../java/text/AttributedCharacterIterator';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class FormattedNumberRange implements FormattedValue {
    public static class: Class<FormattedNumberRange>;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public subSequence(param0: number, param1: number): CharSequence;
    public nextPosition(param0: ConstrainedFieldPosition): boolean;
    public toCharacterIterator(): AttributedCharacterIterator;
    public charAt(param0: number): string;
    public getSecondBigDecimal(): BigDecimal;
    public appendTo<A>(param0: Appendable): Appendable;
    public length(): number;
    public getFirstBigDecimal(): BigDecimal;
    public getIdentityResult(): RangeIdentityResult;
    public hashCode(): number;
}
