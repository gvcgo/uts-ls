import Context from '../../android/content/Context';
import Bundle from '../../android/os/Bundle';
import Parcelable from '../../android/os/Parcelable';
import DialogPreference from '../../android/preference/DialogPreference';
import TypedArray from '../../android/content/res/TypedArray';
import AttributeSet from '../../android/util/AttributeSet';
import View from '../../android/view/View';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import EditText from '../../android/widget/EditText';
export default class EditTextPreference extends DialogPreference {
    public static class: Class<EditTextPreference>;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public shouldDisableDependents(): boolean;
    public getText(): string;
    protected showDialog(param0: Bundle): void;
    protected onGetDefaultValue(param0: TypedArray, param1: number): Object;
    protected onDialogClosed(param0: boolean): void;
    protected onSaveInstanceState(): Parcelable;
    protected onSetInitialValue(param0: boolean, param1: Object): void;
    protected onBindDialogView(param0: View): void;
    public getEditText(): EditText;
    protected onRestoreInstanceState(param0: Parcelable): void;
    protected onAddEditTextToDialogView(param0: View, param1: EditText): void;
    public setText(param0: string): void;
}
