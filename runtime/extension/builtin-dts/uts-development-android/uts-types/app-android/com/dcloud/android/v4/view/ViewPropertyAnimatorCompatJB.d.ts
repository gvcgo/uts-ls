import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
import ViewPropertyAnimatorListener from '../../../../../com/dcloud/android/v4/view/ViewPropertyAnimatorListener';
import Runnable from '../../../../../java/lang/Runnable';
export default class ViewPropertyAnimatorCompatJB {
    public static class: Class<ViewPropertyAnimatorCompatJB>;
    public constructor();
    public static withEndAction(param0: View, param1: Runnable): void;
    public static withStartAction(param0: View, param1: Runnable): void;
    public static setListener(param0: View, param1: ViewPropertyAnimatorListener): void;
    public static withLayer(param0: View): void;
}
