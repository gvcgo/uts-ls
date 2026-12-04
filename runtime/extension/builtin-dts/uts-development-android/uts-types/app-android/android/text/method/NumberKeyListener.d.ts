import KeyEvent from '../../../android/view/KeyEvent';
import Spanned from '../../../android/text/Spanned';
import CharSequence from '../../../java/lang/CharSequence';
import Spannable from '../../../android/text/Spannable';
import Editable from '../../../android/text/Editable';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import InputFilter from '../../../android/text/InputFilter';
import BaseKeyListener from '../../../android/text/method/BaseKeyListener';
export default class NumberKeyListener extends BaseKeyListener implements InputFilter {
    public static class: Class<NumberKeyListener>;
    public constructor();
    public onKeyDown(param0: View, param1: Editable, param2: number, param3: KeyEvent): boolean;
    protected lookup(param0: KeyEvent, param1: Spannable): number;
    protected getAcceptedChars(): string[];
    public filter(param0: CharSequence, param1: number, param2: number, param3: Spanned, param4: number, param5: number): CharSequence;
    protected static ok(param0: string[], param1: string): boolean;
}
