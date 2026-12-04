import FormattedValue from '../../../../android/icu/text/FormattedValue';
import CharSequence from '../../../../java/lang/CharSequence';
import AttributedCharacterIterator from '../../../../java/text/AttributedCharacterIterator';
import Appendable from '../../../../java/lang/Appendable';
import ConstrainedFieldPosition from '../../../../android/icu/text/ConstrainedFieldPosition';
import Class from '../../../../java/lang/Class';
export default class FormattedDateInterval implements FormattedValue {
    public static class: Class<FormattedDateInterval>;
    public constructor();
    public charAt(param0: number): string;
    public toString(): string;
    public appendTo<A>(param0: Appendable): Appendable;
    public subSequence(param0: number, param1: number): CharSequence;
    public nextPosition(param0: ConstrainedFieldPosition): boolean;
    public toCharacterIterator(): AttributedCharacterIterator;
    public length(): number;
}
