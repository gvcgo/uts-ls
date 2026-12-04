import Context from '../../../../android/content/Context';
import FragmentManager from '../../../../androidx/fragment/app/FragmentManager';
import Bundle from '../../../../android/os/Bundle';
import Fragment from '../../../../androidx/fragment/app/Fragment';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
export default class FragmentLifecycleCallbacks {
    public static class: Class<FragmentLifecycleCallbacks>;
    public constructor();
    public onFragmentPreCreated(param0: FragmentManager, param1: Fragment, param2: Bundle): void;
    public onFragmentCreated(param0: FragmentManager, param1: Fragment, param2: Bundle): void;
    public onFragmentViewCreated(param0: FragmentManager, param1: Fragment, param2: View, param3: Bundle): void;
    public onFragmentDetached(param0: FragmentManager, param1: Fragment): void;
    public onFragmentDestroyed(param0: FragmentManager, param1: Fragment): void;
    public onFragmentStopped(param0: FragmentManager, param1: Fragment): void;
    public onFragmentStarted(param0: FragmentManager, param1: Fragment): void;
    public onFragmentActivityCreated(param0: FragmentManager, param1: Fragment, param2: Bundle): void;
    public onFragmentAttached(param0: FragmentManager, param1: Fragment, param2: Context): void;
    public onFragmentResumed(param0: FragmentManager, param1: Fragment): void;
    public onFragmentSaveInstanceState(param0: FragmentManager, param1: Fragment, param2: Bundle): void;
    public onFragmentViewDestroyed(param0: FragmentManager, param1: Fragment): void;
    public onFragmentPreAttached(param0: FragmentManager, param1: Fragment, param2: Context): void;
    public onFragmentPaused(param0: FragmentManager, param1: Fragment): void;
}
