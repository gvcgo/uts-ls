import Context from '../../../android/content/Context';
import AnimationOrAnimator from '../../../androidx/fragment/app/FragmentAnim/AnimationOrAnimator';
import Fragment from '../../../androidx/fragment/app/Fragment';
import Class from '../../../java/lang/Class';
import Callback from '../../../androidx/fragment/app/FragmentTransition/Callback';
export default class FragmentAnim {
    public static class: Class<FragmentAnim>;
    public static loadAnimation(param0: Context, param1: Fragment, param2: boolean, param3: boolean): AnimationOrAnimator;
    public static animateRemoveFragment(param0: Fragment, param1: AnimationOrAnimator, param2: Callback): void;
}
