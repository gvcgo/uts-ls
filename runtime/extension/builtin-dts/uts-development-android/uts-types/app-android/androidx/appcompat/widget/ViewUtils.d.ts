import Rect from '../../../android/graphics/Rect';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Method from '../../../java/lang/reflect/Method';
export default class ViewUtils {
    public static class: Class<ViewUtils>;
    public static computeFitSystemWindows(param0: View, param1: Rect, param2: Rect): void;
    public static makeOptionalFitsSystemWindows(param0: View): void;
    public static isLayoutRtl(param0: View): boolean;
}
