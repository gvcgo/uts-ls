import Bundle from '../../../android/os/Bundle';
import FragmentResultListener from '../../../androidx/fragment/app/FragmentResultListener';
import Class from '../../../java/lang/Class';
export default interface FragmentResultOwner {
    clearFragmentResult(param0: string): void;
    setFragmentResultListener(param0: string, param1: androidx.lifecycle.LifecycleOwner, param2: FragmentResultListener): void;
    setFragmentResult(param0: string, param1: Bundle): void;
    clearFragmentResultListener(param0: string): void;
}
