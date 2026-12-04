import OnTouchListener from '../../../../../../android/view/View/OnTouchListener';
import MotionEvent from '../../../../../../android/view/MotionEvent';
import View from '../../../../../../android/view/View';
import Class from '../../../../../../java/lang/Class';
import OnActivePseudoListner from '../../../../../../com/taobao/weex/ui/component/pesudo/OnActivePseudoListner';
export default class TouchActivePseudoListener implements OnTouchListener {
    public static class: Class<TouchActivePseudoListener>;
    public constructor(param0: OnActivePseudoListner, param1: boolean);
    public onTouch(param0: View, param1: MotionEvent): boolean;
}
