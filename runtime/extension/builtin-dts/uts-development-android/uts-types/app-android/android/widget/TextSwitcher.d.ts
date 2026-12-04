import ViewSwitcher from '../../android/widget/ViewSwitcher';
import Context from '../../android/content/Context';
import LayoutParams from '../../android/view/ViewGroup/LayoutParams';
import CharSequence from '../../java/lang/CharSequence';
import AttributeSet from '../../android/util/AttributeSet';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
export default class TextSwitcher extends ViewSwitcher {
    public static class: Class<TextSwitcher>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet);
    public addView(param0: View, param1: number, param2: LayoutParams): void;
    public setCurrentText(param0: CharSequence): void;
    public addView(param0: View, param1: LayoutParams): void;
    public setText(param0: CharSequence): void;
    public addView(param0: View): void;
    public addView(param0: View, param1: number): void;
    public addView(param0: View, param1: number, param2: number): void;
    public getAccessibilityClassName(): CharSequence;
}
