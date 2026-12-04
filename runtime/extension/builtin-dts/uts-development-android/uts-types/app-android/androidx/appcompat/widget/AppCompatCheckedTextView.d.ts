import Context from '../../../android/content/Context';
import AppCompatTextHelper from '../../../androidx/appcompat/widget/AppCompatTextHelper';
import AttributeSet from '../../../android/util/AttributeSet';
import Callback from '../../../android/view/ActionMode/Callback';
import InputConnection from '../../../android/view/inputmethod/InputConnection';
import CheckedTextView from '../../../android/widget/CheckedTextView';
import Class from '../../../java/lang/Class';
import EditorInfo from '../../../android/view/inputmethod/EditorInfo';
import Drawable from '../../../android/graphics/drawable/Drawable';
export default class AppCompatCheckedTextView extends CheckedTextView {
    public static class: Class<AppCompatCheckedTextView>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    protected drawableStateChanged(): void;
    public setCustomSelectionActionModeCallback(param0: Callback): void;
    public onCreateInputConnection(param0: EditorInfo): InputConnection;
    public setTextAppearance(param0: Context, param1: number): void;
    public setTextAppearance(param0: number): void;
    public setCheckMarkDrawable(param0: number): void;
    public setCheckMarkDrawable(param0: Drawable): void;
}
