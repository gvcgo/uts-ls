import Layout from '../../android/text/Layout';
import CharSequence from '../../java/lang/CharSequence';
import Spannable from '../../android/text/Spannable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Selection {
    public static class: Class<Selection>;
    public static SELECTION_END: Object;
    public static SELECTION_START: Object;
    public static extendUp(param0: Spannable, param1: Layout): boolean;
    public static extendRight(param0: Spannable, param1: Layout): boolean;
    public static setSelection(param0: Spannable, param1: number, param2: number): void;
    public static selectAll(param0: Spannable): void;
    public static extendToRightEdge(param0: Spannable, param1: Layout): boolean;
    public static moveToRightEdge(param0: Spannable, param1: Layout): boolean;
    public static moveRight(param0: Spannable, param1: Layout): boolean;
    public static extendDown(param0: Spannable, param1: Layout): boolean;
    public static getSelectionStart(param0: CharSequence): number;
    public static moveUp(param0: Spannable, param1: Layout): boolean;
    public static extendToLeftEdge(param0: Spannable, param1: Layout): boolean;
    public static getSelectionEnd(param0: CharSequence): number;
    public static moveToLeftEdge(param0: Spannable, param1: Layout): boolean;
    public static moveDown(param0: Spannable, param1: Layout): boolean;
    public static extendLeft(param0: Spannable, param1: Layout): boolean;
    public static removeSelection(param0: Spannable): void;
    public static setSelection(param0: Spannable, param1: number): void;
    public static extendSelection(param0: Spannable, param1: number): void;
    public static moveLeft(param0: Spannable, param1: Layout): boolean;
}
