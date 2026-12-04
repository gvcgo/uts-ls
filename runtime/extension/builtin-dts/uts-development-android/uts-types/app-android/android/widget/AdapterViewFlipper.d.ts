import AdapterViewAnimator from '../../android/widget/AdapterViewAnimator';
import Context from '../../android/content/Context';
import Adapter from '../../android/widget/Adapter';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import Class from '../../java/lang/Class';
export default class AdapterViewFlipper extends AdapterViewAnimator {
    public static class: Class<AdapterViewFlipper>;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public showPrevious(): void;
    protected onDetachedFromWindow(): void;
    public setFlipInterval(param0: number): void;
    public isFlipping(): boolean;
    public showNext(): void;
    public fyiWillBeAdvancedByHostKThx(): void;
    public isAutoStart(): boolean;
    public setAutoStart(param0: boolean): void;
    protected onWindowVisibilityChanged(param0: number): void;
    public startFlipping(): void;
    public setAdapter(param0: Adapter): void;
    public getFlipInterval(): number;
    protected onAttachedToWindow(): void;
    public getAccessibilityClassName(): CharSequence;
    public stopFlipping(): void;
}
