import LayoutTransition from '../../../android/animation/LayoutTransition';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import ViewGroup from '../../../android/view/ViewGroup';
export default interface TransitionListener {
    startTransition(param0: LayoutTransition, param1: ViewGroup, param2: View, param3: number): void;
    endTransition(param0: LayoutTransition, param1: ViewGroup, param2: View, param3: number): void;
}
