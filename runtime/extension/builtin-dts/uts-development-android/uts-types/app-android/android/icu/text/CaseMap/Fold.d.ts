import CharSequence from '../../../../java/lang/CharSequence';
import Edits from '../../../../android/icu/text/Edits';
import Appendable from '../../../../java/lang/Appendable';
import Class from '../../../../java/lang/Class';
import CaseMap from '../../../../android/icu/text/CaseMap';
export default class Fold extends CaseMap {
    public static class: Class<Fold>;
    public turkic(): Fold;
    public apply(param0: CharSequence): string;
    public omitUnchangedText(): CaseMap;
    public apply<A>(param0: CharSequence, param1: Appendable, param2: Edits): Appendable;
    public omitUnchangedText(): Fold;
}
