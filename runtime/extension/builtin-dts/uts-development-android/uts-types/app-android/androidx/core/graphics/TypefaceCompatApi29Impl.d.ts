import Typeface from '../../../android/graphics/Typeface';
import Context from '../../../android/content/Context';
import TypefaceCompatBaseImpl from '../../../androidx/core/graphics/TypefaceCompatBaseImpl';
import CancellationSignal from '../../../android/os/CancellationSignal';
import FontInfo from '../../../androidx/core/provider/FontsContractCompat/FontInfo';
import Class from '../../../java/lang/Class';
import FontFamilyFilesResourceEntry from '../../../androidx/core/content/res/FontResourcesParserCompat/FontFamilyFilesResourceEntry';
import Resources from '../../../android/content/res/Resources';
import InputStream from '../../../java/io/InputStream';
export default class TypefaceCompatApi29Impl extends TypefaceCompatBaseImpl {
    public static class: Class<TypefaceCompatApi29Impl>;
    public constructor();
    public createFromFontInfo(param0: Context, param1: CancellationSignal, param2: FontInfo[], param3: number): Typeface;
    public createFromFontFamilyFilesResourceEntry(param0: Context, param1: FontFamilyFilesResourceEntry, param2: Resources, param3: number): Typeface;
    public createFromResourcesFontFile(param0: Context, param1: Resources, param2: number, param3: string, param4: number): Typeface;
    protected findBestInfo(param0: FontInfo[], param1: number): FontInfo;
    protected createFromInputStream(param0: Context, param1: InputStream): Typeface;
}
