import Typeface from '../../../android/graphics/Typeface';
import Context from '../../../android/content/Context';
import CancellationSignal from '../../../android/os/CancellationSignal';
import ConcurrentHashMap from '../../../java/util/concurrent/ConcurrentHashMap';
import FontInfo from '../../../androidx/core/provider/FontsContractCompat/FontInfo';
import FontFileResourceEntry from '../../../androidx/core/content/res/FontResourcesParserCompat/FontFileResourceEntry';
import StyleExtractor from '../../../androidx/core/graphics/TypefaceCompatBaseImpl/StyleExtractor';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import FontFamilyFilesResourceEntry from '../../../androidx/core/content/res/FontResourcesParserCompat/FontFamilyFilesResourceEntry';
import InputStream from '../../../java/io/InputStream';
import Resources from '../../../android/content/res/Resources';
export default class TypefaceCompatBaseImpl {
    public static class: Class<TypefaceCompatBaseImpl>;
    public constructor();
    protected findBestInfo(param0: FontInfo[], param1: number): FontInfo;
    public getFontFamily(param0: Typeface): FontFamilyFilesResourceEntry;
    protected createFromInputStream(param0: Context, param1: InputStream): Typeface;
    public createFromFontInfo(param0: Context, param1: CancellationSignal, param2: FontInfo[], param3: number): Typeface;
    public createFromFontFamilyFilesResourceEntry(param0: Context, param1: FontFamilyFilesResourceEntry, param2: Resources, param3: number): Typeface;
    public createFromResourcesFontFile(param0: Context, param1: Resources, param2: number, param3: string, param4: number): Typeface;
}
