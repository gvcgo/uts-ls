import ViewSwitcher from '../../android/widget/ViewSwitcher';
import Context from '../../android/content/Context';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import Uri from '../../android/net/Uri';
import Class from '../../java/lang/Class';
import Drawable from '../../android/graphics/drawable/Drawable';
export default class ImageSwitcher extends ViewSwitcher {
    public static class: Class<ImageSwitcher>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet);
    public setImageDrawable(param0: Drawable): void;
    public setImageResource(param0: number): void;
    public setImageURI(param0: Uri): void;
    public getAccessibilityClassName(): CharSequence;
}
