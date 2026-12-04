import Typeface from '../../../android/graphics/Typeface';
import Context from '../../../android/content/Context';
import TypefaceCompatBaseImpl from '../../../androidx/core/graphics/TypefaceCompatBaseImpl';
import CancellationSignal from '../../../android/os/CancellationSignal';
import FontCallback from '../../../androidx/core/content/res/ResourcesCompat/FontCallback';
import FontInfo from '../../../androidx/core/provider/FontsContractCompat/FontInfo';
import LruCache from '../../../androidx/collection/LruCache';
import Handler from '../../../android/os/Handler';
import Class from '../../../java/lang/Class';
import FamilyResourceEntry from '../../../androidx/core/content/res/FontResourcesParserCompat/FamilyResourceEntry';
import Resources from '../../../android/content/res/Resources';
import ResourcesCallbackAdapter from '../../../androidx/core/graphics/TypefaceCompat/ResourcesCallbackAdapter';
export default class TypefaceCompat {
    public static class: Class<TypefaceCompat>;
    static ResourcesCallbackAdapter: typeof ResourcesCallbackAdapter;
    public static clearCache(): void;
    public static createFromResourcesFamilyXml(param0: Context, param1: FamilyResourceEntry, param2: Resources, param3: number, param4: number, param5: FontCallback, param6: Handler, param7: boolean): Typeface;
    public static createFromFontInfo(param0: Context, param1: CancellationSignal, param2: FontInfo[], param3: number): Typeface;
    public static createFromResourcesFontFile(param0: Context, param1: Resources, param2: number, param3: string, param4: number): Typeface;
    public static create(param0: Context, param1: Typeface, param2: number): Typeface;
    public static findFromCache(param0: Resources, param1: number, param2: number): Typeface;
}
