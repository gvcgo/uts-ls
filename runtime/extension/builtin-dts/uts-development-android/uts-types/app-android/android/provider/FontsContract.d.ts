import Typeface from '../../android/graphics/Typeface';
import Context from '../../android/content/Context';
import FontFamilyResult from '../../android/provider/FontsContract/FontFamilyResult';
import CancellationSignal from '../../android/os/CancellationSignal';
import FontRequest from '../../android/provider/FontRequest';
import FontInfo from '../../android/provider/FontsContract/FontInfo';
import Handler from '../../android/os/Handler';
import Class from '../../java/lang/Class';
import Columns from '../../android/provider/FontsContract/Columns';
import FontRequestCallback from '../../android/provider/FontsContract/FontRequestCallback';
export default class FontsContract {
    public static class: Class<FontsContract>;
    static FontFamilyResult: typeof FontFamilyResult;
    static FontRequestCallback: typeof FontRequestCallback;
    static Columns: typeof Columns;
    static FontInfo: typeof FontInfo;
    public static requestFonts(param0: Context, param1: FontRequest, param2: Handler, param3: CancellationSignal, param4: FontRequestCallback): void;
    public static buildTypeface(param0: Context, param1: CancellationSignal, param2: FontInfo[]): Typeface;
    public static fetchFonts(param0: Context, param1: CancellationSignal, param2: FontRequest): FontFamilyResult;
}
