import Context from '../../../android/content/Context';
import Rect from '../../../android/graphics/Rect';
import Uri from '../../../android/net/Uri';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default class QuickContact {
    public static class: Class<QuickContact>;
    public static MODE_SMALL: number;
    public static EXTRA_PRIORITIZED_MIMETYPE: string;
    public static MODE_MEDIUM: number;
    public static MODE_LARGE: number;
    public static ACTION_QUICK_CONTACT: string;
    public static EXTRA_EXCLUDE_MIMES: string;
    public static EXTRA_MODE: string;
    public constructor();
    public static showQuickContact(param0: Context, param1: View, param2: Uri, param3: number, param4: string[]): void;
    public static showQuickContact(param0: Context, param1: Rect, param2: Uri, param3: number, param4: string[]): void;
    public static showQuickContact(param0: Context, param1: Rect, param2: Uri, param3: string[], param4: string): void;
    public static showQuickContact(param0: Context, param1: View, param2: Uri, param3: string[], param4: string): void;
}
