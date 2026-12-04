import Typeface from '../../../../android/graphics/Typeface';
import Context from '../../../../android/content/Context';
import FontCallback from '../../../../androidx/core/content/res/ResourcesCompat/FontCallback';
import Drawable from '../../../../android/graphics/drawable/Drawable';
import ColorStateList from '../../../../android/content/res/ColorStateList';
import TypedValue from '../../../../android/util/TypedValue';
import Handler from '../../../../android/os/Handler';
import Class from '../../../../java/lang/Class';
import Theme from '../../../../android/content/res/Resources/Theme';
import Resources from '../../../../android/content/res/Resources';
import ThemeCompat from '../../../../androidx/core/content/res/ResourcesCompat/ThemeCompat';
export default class ResourcesCompat {
    public static class: Class<ResourcesCompat>;
    public static ID_NULL: number;
    static FontCallback: typeof FontCallback;
    static ThemeCompat: typeof ThemeCompat;
    public static getCachedFont(param0: Context, param1: number): Typeface;
    public static getFloat(param0: Resources, param1: number): number;
    public static getDrawableForDensity(param0: Resources, param1: number, param2: number, param3: Theme): Drawable;
    public static getColor(param0: Resources, param1: number, param2: Theme): number;
    public static getDrawable(param0: Resources, param1: number, param2: Theme): Drawable;
    public static getFont(param0: Context, param1: number, param2: TypedValue, param3: number, param4: FontCallback): Typeface;
    public static getFont(param0: Context, param1: number, param2: FontCallback, param3: Handler): void;
    public static getFont(param0: Context, param1: number): Typeface;
    public static getColorStateList(param0: Resources, param1: number, param2: Theme): ColorStateList;
}
