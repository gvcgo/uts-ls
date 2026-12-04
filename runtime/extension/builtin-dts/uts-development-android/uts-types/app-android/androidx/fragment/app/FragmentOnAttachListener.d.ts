import FragmentManager from '../../../androidx/fragment/app/FragmentManager';
import Fragment from '../../../androidx/fragment/app/Fragment';
import Class from '../../../java/lang/Class';
export default interface FragmentOnAttachListener {
    onAttachFragment(param0: FragmentManager, param1: Fragment): void;
}
