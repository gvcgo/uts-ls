import AdapterViewAnimator from '../../android/widget/AdapterViewAnimator';
import Context from '../../android/content/Context';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import MotionEvent from '../../android/view/MotionEvent';
import Canvas from '../../android/graphics/Canvas';
import Class from '../../java/lang/Class';
export default class StackView extends AdapterViewAnimator {
    public static class: Class<StackView>;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public showPrevious(): void;
    protected onLayout(param0: boolean, param1: number, param2: number, param3: number, param4: number): void;
    protected dispatchDraw(param0: Canvas): void;
    public onGenericMotionEvent(param0: MotionEvent): boolean;
    protected onMeasure(param0: number, param1: number): void;
    public showNext(): void;
    public onInterceptTouchEvent(param0: MotionEvent): boolean;
    public advance(): void;
    public getAccessibilityClassName(): CharSequence;
    public onTouchEvent(param0: MotionEvent): boolean;
}
