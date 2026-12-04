import Context from '../../android/content/Context';
import AttributeSet from '../../android/util/AttributeSet';
import Class from '../../java/lang/Class';
import ExtractedText from '../../android/view/inputmethod/ExtractedText';
import EditText from '../../android/widget/EditText';
export default class ExtractEditText extends EditText {
    public static class: Class<ExtractEditText>;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public hasFocus(): boolean;
    public performClick(): boolean;
    public onTextContextMenuItem(param0: number): boolean;
    public isFocused(): boolean;
    public finishInternalChanges(): void;
    public setExtractedText(param0: ExtractedText): void;
    public hasVerticalScrollBar(): boolean;
    public isInputMethodTarget(): boolean;
    public hasWindowFocus(): boolean;
    protected onSelectionChanged(param0: number, param1: number): void;
    public startInternalChanges(): void;
}
