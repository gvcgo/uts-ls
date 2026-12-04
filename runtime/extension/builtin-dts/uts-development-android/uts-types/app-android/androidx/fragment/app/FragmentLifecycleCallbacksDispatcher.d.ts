import FragmentLifecycleCallbacks from '../../../androidx/fragment/app/FragmentManager/FragmentLifecycleCallbacks';
import FragmentManager from '../../../androidx/fragment/app/FragmentManager';
import Bundle from '../../../android/os/Bundle';
import Fragment from '../../../androidx/fragment/app/Fragment';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import CopyOnWriteArrayList from '../../../java/util/concurrent/CopyOnWriteArrayList';
export default class FragmentLifecycleCallbacksDispatcher {
    public static class: Class<FragmentLifecycleCallbacksDispatcher>;
    public constructor(param0: FragmentManager);
    public registerFragmentLifecycleCallbacks(param0: FragmentLifecycleCallbacks, param1: boolean): void;
    public dispatchOnFragmentViewDestroyed(param0: Fragment, param1: boolean): void;
    public unregisterFragmentLifecycleCallbacks(param0: FragmentLifecycleCallbacks): void;
    public dispatchOnFragmentCreated(param0: Fragment, param1: Bundle, param2: boolean): void;
    public dispatchOnFragmentActivityCreated(param0: Fragment, param1: Bundle, param2: boolean): void;
    public dispatchOnFragmentDetached(param0: Fragment, param1: boolean): void;
    public dispatchOnFragmentPreAttached(param0: Fragment, param1: boolean): void;
    public dispatchOnFragmentStopped(param0: Fragment, param1: boolean): void;
    public dispatchOnFragmentPreCreated(param0: Fragment, param1: Bundle, param2: boolean): void;
    public dispatchOnFragmentAttached(param0: Fragment, param1: boolean): void;
    public dispatchOnFragmentResumed(param0: Fragment, param1: boolean): void;
    public dispatchOnFragmentSaveInstanceState(param0: Fragment, param1: Bundle, param2: boolean): void;
    public dispatchOnFragmentStarted(param0: Fragment, param1: boolean): void;
    public dispatchOnFragmentDestroyed(param0: Fragment, param1: boolean): void;
    public dispatchOnFragmentViewCreated(param0: Fragment, param1: View, param2: Bundle, param3: boolean): void;
    public dispatchOnFragmentPaused(param0: Fragment, param1: boolean): void;
}
