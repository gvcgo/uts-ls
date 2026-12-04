import Context from '../../android/content/Context';
import PointerIcon from '../../android/view/PointerIcon';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import MotionEvent from '../../android/view/MotionEvent';
import ImageView from '../../android/widget/ImageView';
import Class from '../../java/lang/Class';
export default class ImageButton extends ImageView {
    public static class: Class<ImageButton>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    protected onSetAlpha(param0: number): boolean;
    public onResolvePointerIcon(param0: MotionEvent, param1: number): PointerIcon;
    public getAccessibilityClassName(): CharSequence;
}
