import BreakIterator from '../../../../android/icu/text/BreakIterator';
import CharSequence from '../../../../java/lang/CharSequence';
import Edits from '../../../../android/icu/text/Edits';
import Appendable from '../../../../java/lang/Appendable';
import Locale from '../../../../java/util/Locale';
import Class from '../../../../java/lang/Class';
import CaseMap from '../../../../android/icu/text/CaseMap';
export default class Title extends CaseMap {
    public static class: Class<Title>;
    public wholeString(): Title;
    public noLowercase(): Title;
    public apply<A>(param0: Locale, param1: BreakIterator, param2: CharSequence, param3: Appendable, param4: Edits): Appendable;
    public omitUnchangedText(): CaseMap;
    public omitUnchangedText(): Title;
    public adjustToCased(): Title;
    public apply(param0: Locale, param1: BreakIterator, param2: CharSequence): string;
    public sentences(): Title;
    public noBreakAdjustment(): Title;
}
