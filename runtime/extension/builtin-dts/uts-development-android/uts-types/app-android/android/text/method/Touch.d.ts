import TextView from '../../../android/widget/TextView';
import Layout from '../../../android/text/Layout';
import MotionEvent from '../../../android/view/MotionEvent';
import Spannable from '../../../android/text/Spannable';
import Class from '../../../java/lang/Class';
export default class Touch {
    public static class: Class<Touch>;
    public static getInitialScrollY(param0: TextView, param1: Spannable): number;
    public static onTouchEvent(param0: TextView, param1: Spannable, param2: MotionEvent): boolean;
    public static scrollTo(param0: TextView, param1: Layout, param2: number, param3: number): void;
    public static getInitialScrollX(param0: TextView, param1: Spannable): number;
}
