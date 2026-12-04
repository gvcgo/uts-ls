import Context from '../../../android/content/Context';
import Class from '../../../java/lang/Class';
import Theme from '../../../android/content/res/Resources/Theme';
import WeakReference from '../../../java/lang/ref/WeakReference';
import Drawable from '../../../android/graphics/drawable/Drawable';
import Resources from '../../../android/content/res/Resources';
export default class VectorEnabledTintResources extends Resources {
    public static class: Class<VectorEnabledTintResources>;
    public static MAX_SDK_WHERE_REQUIRED: number;
    public constructor(param0: Context, param1: Resources);
    public superGetDrawable(param0: number): Drawable;
    public getDrawable(param0: number, param1: Theme): Drawable;
    public getDrawable(param0: number): Drawable;
    public static setCompatVectorFromResourcesEnabled(param0: boolean): void;
    public static shouldBeUsed(): boolean;
    public static isCompatVectorFromResourcesEnabled(): boolean;
}
