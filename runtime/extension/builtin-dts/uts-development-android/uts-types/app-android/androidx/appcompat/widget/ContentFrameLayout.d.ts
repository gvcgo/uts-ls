import Context from '../../../android/content/Context';
import Rect from '../../../android/graphics/Rect';
import TypedValue from '../../../android/util/TypedValue';
import AttributeSet from '../../../android/util/AttributeSet';
import OnAttachListener from '../../../androidx/appcompat/widget/ContentFrameLayout/OnAttachListener';
import FrameLayout from '../../../android/widget/FrameLayout';
import Class from '../../../java/lang/Class';
export default class ContentFrameLayout extends FrameLayout {
    public static class: Class<ContentFrameLayout>;
    static OnAttachListener: typeof OnAttachListener;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public getFixedHeightMinor(): TypedValue;
    protected onDetachedFromWindow(): void;
    protected onMeasure(param0: number, param1: number): void;
    public getFixedHeightMajor(): TypedValue;
    public setAttachListener(param0: OnAttachListener): void;
    public getMinWidthMajor(): TypedValue;
    public getMinWidthMinor(): TypedValue;
    public setDecorPadding(param0: number, param1: number, param2: number, param3: number): void;
    public dispatchFitSystemWindows(param0: Rect): void;
    public getFixedWidthMajor(): TypedValue;
    protected onAttachedToWindow(): void;
    public getFixedWidthMinor(): TypedValue;
}
