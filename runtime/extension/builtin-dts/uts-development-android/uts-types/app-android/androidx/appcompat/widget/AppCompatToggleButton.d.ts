import ColorStateList from '../../../android/content/res/ColorStateList';
import AppCompatBackgroundHelper from '../../../androidx/appcompat/widget/AppCompatBackgroundHelper';
import Context from '../../../android/content/Context';
import AppCompatTextHelper from '../../../androidx/appcompat/widget/AppCompatTextHelper';
import AttributeSet from '../../../android/util/AttributeSet';
import TintableBackgroundView from '../../../androidx/core/view/TintableBackgroundView';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
import ToggleButton from '../../../android/widget/ToggleButton';
export default class AppCompatToggleButton extends ToggleButton implements TintableBackgroundView {
    public static class: Class<AppCompatToggleButton>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    public getSupportBackgroundTintList(): ColorStateList;
    public getSupportBackgroundTintMode(): Mode;
    protected drawableStateChanged(): void;
    public setBackgroundDrawable(param0: Drawable): void;
    public setSupportBackgroundTintMode(param0: Mode): void;
    public setSupportBackgroundTintList(param0: ColorStateList): void;
    public setBackgroundResource(param0: number): void;
}
