import OnBackPressedCallback from '../../androidx/activity/OnBackPressedCallback';
import Cancellable from '../../androidx/activity/Cancellable';
import Class from '../../java/lang/Class';
import ArrayDeque from '../../java/util/ArrayDeque';
import Runnable from '../../java/lang/Runnable';
export default class OnBackPressedDispatcher {
    public static class: Class<OnBackPressedDispatcher>;
    public mOnBackPressedCallbacks: ArrayDeque<any>;
    public constructor();
    public constructor(param0: Runnable);
    public addCallback(param0: androidx.lifecycle.LifecycleOwner, param1: OnBackPressedCallback): void;
    public hasEnabledCallbacks(): boolean;
    public addCallback(param0: OnBackPressedCallback): void;
    public addCancellableCallback(param0: OnBackPressedCallback): Cancellable;
    public onBackPressed(): void;
}
