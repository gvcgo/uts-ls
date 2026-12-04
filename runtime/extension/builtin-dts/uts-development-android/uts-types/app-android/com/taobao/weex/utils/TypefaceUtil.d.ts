import Typeface from '../../../../android/graphics/Typeface';
import FontDO from '../../../../com/taobao/weex/utils/FontDO';
import Map from '../../../../java/util/Map';
import Paint from '../../../../android/graphics/Paint';
import Class from '../../../../java/lang/Class';
export default class TypefaceUtil {
    public static class: Class<TypefaceUtil>;
    public static ACTION_TYPE_FACE_AVAILABLE: string;
    public static FONT_CACHE_DIR_NAME: string;
    public constructor();
    public static registerNativeFont(param0: Map<any, any>): void;
    public static removeFontDO(param0: string): void;
    public static getOrCreateTypeface(param0: string, param1: number): Typeface;
    public static getFontDO(param0: string): FontDO;
    public static loadTypeface(param0: FontDO, param1: boolean): void;
    public static putFontDO(param0: FontDO): void;
    public static applyFontStyle(param0: Paint, param1: number, param2: number, param3: string): void;
}
