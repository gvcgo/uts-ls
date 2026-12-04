import Unregister from '../../../../../../com/taobao/weex/ui/component/helper/SoftKeyboardDetector/Unregister';
import View from '../../../../../../android/view/View';
import Class from '../../../../../../java/lang/Class';
import OnKeyboardEventListener from '../../../../../../com/taobao/weex/ui/component/helper/SoftKeyboardDetector/OnKeyboardEventListener';
import DefaultUnRegister from '../../../../../../com/taobao/weex/ui/component/helper/SoftKeyboardDetector/DefaultUnRegister';
import Activity from '../../../../../../android/app/Activity';
export default class SoftKeyboardDetector {
    public static class: Class<SoftKeyboardDetector>;
    static OnKeyboardEventListener: typeof OnKeyboardEventListener;
    static Unregister: typeof Unregister;
    static DefaultUnRegister: typeof DefaultUnRegister;
    public constructor();
    public static isKeyboardVisible(param0: Activity): boolean;
    public static getActivityRoot(param0: Activity): View;
    public static registerKeyboardEventListener(param0: Activity, param1: OnKeyboardEventListener): Unregister;
}
