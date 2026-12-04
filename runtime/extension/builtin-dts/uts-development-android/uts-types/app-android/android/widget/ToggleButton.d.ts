import Context from '../../android/content/Context';
import CharSequence from '../../java/lang/CharSequence';
import AttributeSet from '../../android/util/AttributeSet';
import CompoundButton from '../../android/widget/CompoundButton';
import Class from '../../java/lang/Class';
import Drawable from '../../android/graphics/drawable/Drawable';
export default class ToggleButton extends CompoundButton {
    public static class: Class<ToggleButton>;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public setTextOff(param0: CharSequence): void;
    public getTextOff(): CharSequence;
    protected onFinishInflate(): void;
    public setChecked(param0: boolean): void;
    protected drawableStateChanged(): void;
    public setBackgroundDrawable(param0: Drawable): void;
    public getDisabledAlpha(): number;
    public setTextOn(param0: CharSequence): void;
    public getAccessibilityClassName(): CharSequence;
    public getTextOn(): CharSequence;
}
