import Class from '../../../../../java/lang/Class';
import FamilyResourceEntry from '../../../../../androidx/core/content/res/FontResourcesParserCompat/FamilyResourceEntry';
import FontFileResourceEntry from '../../../../../androidx/core/content/res/FontResourcesParserCompat/FontFileResourceEntry';
export default class FontFamilyFilesResourceEntry implements FamilyResourceEntry {
    public static class: Class<FontFamilyFilesResourceEntry>;
    public constructor(param0: FontFileResourceEntry[]);
    public getEntries(): FontFileResourceEntry[];
}
