import Unregister from '../../../../../../../com/taobao/weex/ui/component/helper/SoftKeyboardDetector/Unregister';
import OnGlobalLayoutListener from '../../../../../../../android/view/ViewTreeObserver/OnGlobalLayoutListener';
import Class from '../../../../../../../java/lang/Class';
import WeakReference from '../../../../../../../java/lang/ref/WeakReference';
import Activity from '../../../../../../../android/app/Activity';
export default class DefaultUnRegister implements Unregister {
    public static class: Class<DefaultUnRegister>;
    public constructor(param0: Activity, param1: OnGlobalLayoutListener);
    public execute(): void;
}
