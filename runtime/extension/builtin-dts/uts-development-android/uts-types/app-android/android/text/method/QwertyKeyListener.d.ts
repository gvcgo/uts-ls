import KeyEvent from '../../../android/view/KeyEvent';
import Spannable from '../../../android/text/Spannable';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import { Capitalize } from '../../../android/text/method/TextKeyListener/Capitalize';
import Editable from '../../../android/text/Editable';
import BaseKeyListener from '../../../android/text/method/BaseKeyListener';
export default class QwertyKeyListener extends BaseKeyListener {
    public static class: Class<QwertyKeyListener>;
    public constructor(param0: Capitalize, param1: boolean);
    public getInputType(): number;
    public onKeyDown(param0: View, param1: Editable, param2: number, param3: KeyEvent): boolean;
    public static getInstanceForFullKeyboard(): QwertyKeyListener;
    public static markAsReplaced(param0: Spannable, param1: number, param2: number, param3: string): void;
    public static getInstance(param0: boolean, param1: Capitalize): QwertyKeyListener;
}
