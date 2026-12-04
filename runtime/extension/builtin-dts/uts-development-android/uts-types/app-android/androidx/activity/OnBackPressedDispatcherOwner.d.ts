import OnBackPressedDispatcher from '../../androidx/activity/OnBackPressedDispatcher';
import Class from '../../java/lang/Class';
export default interface OnBackPressedDispatcherOwner extends androidx.lifecycle.LifecycleOwner {
    getOnBackPressedDispatcher(): OnBackPressedDispatcher;
}
