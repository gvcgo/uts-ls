import ViewConfiguration from '../../../android/view/ViewConfiguration';
import Context from '../../../android/content/Context';
import Class from '../../../java/lang/Class';
import Method from '../../../java/lang/reflect/Method';
export default class ViewConfigurationCompat {
    public static class: Class<ViewConfigurationCompat>;
    public static hasPermanentMenuKey(param0: ViewConfiguration): boolean;
    public static getScaledVerticalScrollFactor(param0: ViewConfiguration, param1: Context): number;
    public static shouldShowMenuShortcutsWhenKeyboardPresent(param0: ViewConfiguration, param1: Context): boolean;
    public static getScaledHorizontalScrollFactor(param0: ViewConfiguration, param1: Context): number;
    public static getScaledPagingTouchSlop(param0: ViewConfiguration): number;
    public static getScaledHoverSlop(param0: ViewConfiguration): number;
}
