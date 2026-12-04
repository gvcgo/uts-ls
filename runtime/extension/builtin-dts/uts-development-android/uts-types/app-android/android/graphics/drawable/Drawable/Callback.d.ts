import Class from '../../../../java/lang/Class';
import Drawable from '../../../../android/graphics/drawable/Drawable';
import Runnable from '../../../../java/lang/Runnable';
export default interface Callback {
    unscheduleDrawable(param0: Drawable, param1: Runnable): void;
    scheduleDrawable(param0: Drawable, param1: Runnable, param2: number): void;
    invalidateDrawable(param0: Drawable): void;
}
