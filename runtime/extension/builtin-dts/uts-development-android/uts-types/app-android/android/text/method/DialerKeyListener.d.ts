import KeyEvent from '../../../android/view/KeyEvent';
import NumberKeyListener from '../../../android/text/method/NumberKeyListener';
import Spannable from '../../../android/text/Spannable';
import Class from '../../../java/lang/Class';
export default class DialerKeyListener extends NumberKeyListener {
    public static class: Class<DialerKeyListener>;
    public static CHARACTERS: string[];
    public constructor();
    public getInputType(): number;
    protected lookup(param0: KeyEvent, param1: Spannable): number;
    protected getAcceptedChars(): string[];
    public static getInstance(): DialerKeyListener;
}
