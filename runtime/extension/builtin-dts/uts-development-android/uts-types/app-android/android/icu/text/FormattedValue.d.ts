import AttributedCharacterIterator from '../../../java/text/AttributedCharacterIterator';
import CharSequence from '../../../java/lang/CharSequence';
import Appendable from '../../../java/lang/Appendable';
import ConstrainedFieldPosition from '../../../android/icu/text/ConstrainedFieldPosition';
import Class from '../../../java/lang/Class';
export default interface FormattedValue extends CharSequence {
    toString(): string;
    appendTo<A>(param0: Appendable): Appendable;
    nextPosition(param0: ConstrainedFieldPosition): boolean;
    toCharacterIterator(): AttributedCharacterIterator;
}
