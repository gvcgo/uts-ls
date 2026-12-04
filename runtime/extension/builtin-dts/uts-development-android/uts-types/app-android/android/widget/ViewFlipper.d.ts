import Context from '../../android/content/Context';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import ViewAnimator from '../../android/widget/ViewAnimator';
import Class from '../../java/lang/Class';
export default class ViewFlipper extends ViewAnimator {
    public static class: Class<ViewFlipper>;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    protected onDetachedFromWindow(): void;
    public setFlipInterval(param0: number): void;
    public isFlipping(): boolean;
    public isAutoStart(): boolean;
    public setAutoStart(param0: boolean): void;
    protected onWindowVisibilityChanged(param0: number): void;
    public startFlipping(): void;
    public getFlipInterval(): number;
    protected onAttachedToWindow(): void;
    public getAccessibilityClassName(): CharSequence;
    public stopFlipping(): void;
}
