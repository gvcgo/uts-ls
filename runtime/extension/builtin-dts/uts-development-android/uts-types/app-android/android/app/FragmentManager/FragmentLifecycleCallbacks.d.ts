import Fragment from '../../../android/app/Fragment';
import Context from '../../../android/content/Context';
import Bundle from '../../../android/os/Bundle';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import FragmentManager from '../../../android/app/FragmentManager';
export default class FragmentLifecycleCallbacks {
    public static class: Class<FragmentLifecycleCallbacks>;
    public constructor();
    public onFragmentAttached(param0: FragmentManager, param1: Fragment, param2: Context): void;
    public onFragmentPreCreated(param0: FragmentManager, param1: Fragment, param2: Bundle): void;
    public onFragmentActivityCreated(param0: FragmentManager, param1: Fragment, param2: Bundle): void;
    public onFragmentPaused(param0: FragmentManager, param1: Fragment): void;
    public onFragmentViewDestroyed(param0: FragmentManager, param1: Fragment): void;
    public onFragmentDetached(param0: FragmentManager, param1: Fragment): void;
    public onFragmentSaveInstanceState(param0: FragmentManager, param1: Fragment, param2: Bundle): void;
    public onFragmentDestroyed(param0: FragmentManager, param1: Fragment): void;
    public onFragmentCreated(param0: FragmentManager, param1: Fragment, param2: Bundle): void;
    public onFragmentResumed(param0: FragmentManager, param1: Fragment): void;
    public onFragmentStopped(param0: FragmentManager, param1: Fragment): void;
    public onFragmentStarted(param0: FragmentManager, param1: Fragment): void;
    public onFragmentPreAttached(param0: FragmentManager, param1: Fragment, param2: Context): void;
    public onFragmentViewCreated(param0: FragmentManager, param1: Fragment, param2: View, param3: Bundle): void;
}
