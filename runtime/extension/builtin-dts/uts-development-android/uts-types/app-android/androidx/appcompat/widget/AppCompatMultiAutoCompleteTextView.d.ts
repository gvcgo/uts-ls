import AppCompatBackgroundHelper from '../../../androidx/appcompat/widget/AppCompatBackgroundHelper';
import Context from '../../../android/content/Context';
import AppCompatTextHelper from '../../../androidx/appcompat/widget/AppCompatTextHelper';
import TintableBackgroundView from '../../../androidx/core/view/TintableBackgroundView';
import InputConnection from '../../../android/view/inputmethod/InputConnection';
import Drawable from '../../../android/graphics/drawable/Drawable';
import MultiAutoCompleteTextView from '../../../android/widget/MultiAutoCompleteTextView';
import ColorStateList from '../../../android/content/res/ColorStateList';
import AttributeSet from '../../../android/util/AttributeSet';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Class from '../../../java/lang/Class';
import EditorInfo from '../../../android/view/inputmethod/EditorInfo';
export default class AppCompatMultiAutoCompleteTextView extends MultiAutoCompleteTextView implements TintableBackgroundView {
    public static class: Class<AppCompatMultiAutoCompleteTextView>;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public getSupportBackgroundTintList(): ColorStateList;
    public onCreateInputConnection(param0: EditorInfo): InputConnection;
    public getSupportBackgroundTintMode(): Mode;
    protected drawableStateChanged(): void;
    public setTextAppearance(param0: Context, param1: number): void;
    public setBackgroundDrawable(param0: Drawable): void;
    public setSupportBackgroundTintMode(param0: Mode): void;
    public setTextAppearance(param0: number): void;
    public setSupportBackgroundTintList(param0: ColorStateList): void;
    public setDropDownBackgroundResource(param0: number): void;
    public setBackgroundResource(param0: number): void;
}
