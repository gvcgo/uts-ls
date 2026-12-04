import CharSequence from '../../../../java/lang/CharSequence';
import Edits from '../../../../android/icu/text/Edits';
import Appendable from '../../../../java/lang/Appendable';
import Locale from '../../../../java/util/Locale';
import Class from '../../../../java/lang/Class';
import CaseMap from '../../../../android/icu/text/CaseMap';
export default class Upper extends CaseMap {
    public static class: Class<Upper>;
    public omitUnchangedText(): CaseMap;
    public omitUnchangedText(): Upper;
    public apply<A>(param0: Locale, param1: CharSequence, param2: Appendable, param3: Edits): Appendable;
    public apply(param0: Locale, param1: CharSequence): string;
}
