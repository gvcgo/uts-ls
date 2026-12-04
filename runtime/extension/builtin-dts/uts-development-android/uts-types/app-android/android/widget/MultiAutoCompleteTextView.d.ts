import Context from '../../android/content/Context';
import Tokenizer from '../../android/widget/MultiAutoCompleteTextView/Tokenizer';
import CharSequence from '../../java/lang/CharSequence';
import AttributeSet from '../../android/util/AttributeSet';
import CommaTokenizer from '../../android/widget/MultiAutoCompleteTextView/CommaTokenizer';
import Class from '../../java/lang/Class';
import AutoCompleteTextView from '../../android/widget/AutoCompleteTextView';
export default class MultiAutoCompleteTextView extends AutoCompleteTextView {
    public static class: Class<MultiAutoCompleteTextView>;
    static Tokenizer: typeof Tokenizer;
    static CommaTokenizer: typeof CommaTokenizer;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    protected replaceText(param0: CharSequence): void;
    protected performFiltering(param0: CharSequence, param1: number, param2: number, param3: number): void;
    public setTokenizer(param0: Tokenizer): void;
    public enoughToFilter(): boolean;
    protected performFiltering(param0: CharSequence, param1: number): void;
    public performValidation(): void;
    public getAccessibilityClassName(): CharSequence;
}
