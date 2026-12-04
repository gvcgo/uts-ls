import Rect from '../../../android/graphics/Rect';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
export default class DrawableUtils {
    public static class: Class<DrawableUtils>;
    public static INSETS_NONE: Rect;
    public static canSafelyMutateDrawable(param0: Drawable): boolean;
    public static fixDrawable(param0: Drawable): void;
    public static getOpticalBounds(param0: Drawable): Rect;
    public static parseTintMode(param0: number, param1: Mode): Mode;
}
