import Context from '../../../android/content/Context';
import ResourcesWrapper from '../../../androidx/appcompat/widget/ResourcesWrapper';
import Class from '../../../java/lang/Class';
import Theme from '../../../android/content/res/Resources/Theme';
import WeakReference from '../../../java/lang/ref/WeakReference';
import Drawable from '../../../android/graphics/drawable/Drawable';
import Resources from '../../../android/content/res/Resources';
export default class TintResources extends ResourcesWrapper {
    public static class: Class<TintResources>;
    public constructor(param0: Context, param1: Resources);
    public getDrawable(param0: number, param1: Theme): Drawable;
    public getDrawable(param0: number): Drawable;
}
