import Typeface from '../../../android/graphics/Typeface';
import Context from '../../../android/content/Context';
import TypefaceCompatBaseImpl from '../../../androidx/core/graphics/TypefaceCompatBaseImpl';
import ParcelFileDescriptor from '../../../android/os/ParcelFileDescriptor';
import CancellationSignal from '../../../android/os/CancellationSignal';
import FontInfo from '../../../androidx/core/provider/FontsContractCompat/FontInfo';
import Constructor from '../../../java/lang/reflect/Constructor';
import File from '../../../java/io/File';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Method from '../../../java/lang/reflect/Method';
import FontFamilyFilesResourceEntry from '../../../androidx/core/content/res/FontResourcesParserCompat/FontFamilyFilesResourceEntry';
import Resources from '../../../android/content/res/Resources';
export default class TypefaceCompatApi21Impl extends TypefaceCompatBaseImpl {
    public static class: Class<TypefaceCompatApi21Impl>;
    public constructor();
    public createFromFontInfo(param0: Context, param1: CancellationSignal, param2: FontInfo[], param3: number): Typeface;
    public createFromFontFamilyFilesResourceEntry(param0: Context, param1: FontFamilyFilesResourceEntry, param2: Resources, param3: number): Typeface;
}
