import ViewFactory from '../../android/widget/ViewSwitcher/ViewFactory';
import Context from '../../android/content/Context';
import LayoutParams from '../../android/view/ViewGroup/LayoutParams';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import ViewAnimator from '../../android/widget/ViewAnimator';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
export default class ViewSwitcher extends ViewAnimator {
    public static class: Class<ViewSwitcher>;
    static ViewFactory: typeof ViewFactory;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet);
    public addView(param0: View, param1: number, param2: LayoutParams): void;
    public setFactory(param0: ViewFactory): void;
    public addView(param0: View, param1: LayoutParams): void;
    public reset(): void;
    public addView(param0: View): void;
    public getNextView(): View;
    public addView(param0: View, param1: number): void;
    public addView(param0: View, param1: number, param2: number): void;
    public getAccessibilityClassName(): CharSequence;
}
