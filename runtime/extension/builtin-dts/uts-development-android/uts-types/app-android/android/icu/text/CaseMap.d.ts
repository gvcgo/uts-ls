import Title from '../../../android/icu/text/CaseMap/Title';
import Class from '../../../java/lang/Class';
import Fold from '../../../android/icu/text/CaseMap/Fold';
import 1 from '../../../android/icu/text/CaseMap/1';
import Upper from '../../../android/icu/text/CaseMap/Upper';
import Lower from '../../../android/icu/text/CaseMap/Lower';
export default class CaseMap {
    public static class: Class<CaseMap>;
    static Upper: typeof Upper;
    static Fold: typeof Fold;
    static Lower: typeof Lower;
    static Title: typeof Title;
    public constructor(param0: any);
    public omitUnchangedText(): CaseMap;
    public static toTitle(): Title;
    public static toLower(): Lower;
    public static toUpper(): Upper;
    public static fold(): Fold;
}
