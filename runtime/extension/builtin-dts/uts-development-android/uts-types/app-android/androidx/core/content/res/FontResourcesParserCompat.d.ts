import ProviderResourceEntry from '../../../../androidx/core/content/res/FontResourcesParserCompat/ProviderResourceEntry';
import FetchStrategy from '../../../../androidx/core/content/res/FontResourcesParserCompat/FetchStrategy';
import FontFileResourceEntry from '../../../../androidx/core/content/res/FontResourcesParserCompat/FontFileResourceEntry';
import TypedArray from '../../../../android/content/res/TypedArray';
import List from '../../../../java/util/List';
import Class from '../../../../java/lang/Class';
import FamilyResourceEntry from '../../../../androidx/core/content/res/FontResourcesParserCompat/FamilyResourceEntry';
import FontFamilyFilesResourceEntry from '../../../../androidx/core/content/res/FontResourcesParserCompat/FontFamilyFilesResourceEntry';
import XmlPullParser from '../../../../org/xmlpull/v1/XmlPullParser';
import Resources from '../../../../android/content/res/Resources';
export default class FontResourcesParserCompat {
    public static class: Class<FontResourcesParserCompat>;
    public static FETCH_STRATEGY_ASYNC: number;
    public static INFINITE_TIMEOUT_VALUE: number;
    public static FETCH_STRATEGY_BLOCKING: number;
    static FontFileResourceEntry: typeof FontFileResourceEntry;
    static FontFamilyFilesResourceEntry: typeof FontFamilyFilesResourceEntry;
    static FetchStrategy: typeof FetchStrategy;
    static ProviderResourceEntry: typeof ProviderResourceEntry;
    static FamilyResourceEntry: typeof FamilyResourceEntry;
    public static parse(param0: XmlPullParser, param1: Resources): FamilyResourceEntry;
    public static readCerts(param0: Resources, param1: number): List<any>;
}
