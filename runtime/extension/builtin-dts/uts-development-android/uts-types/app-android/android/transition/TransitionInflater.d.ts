import Context from '../../android/content/Context';
import Class from '../../java/lang/Class';
import Transition from '../../android/transition/Transition';
import TransitionManager from '../../android/transition/TransitionManager';
import ViewGroup from '../../android/view/ViewGroup';
export default class TransitionInflater {
    public static class: Class<TransitionInflater>;
    public inflateTransition(param0: number): Transition;
    public inflateTransitionManager(param0: number, param1: ViewGroup): TransitionManager;
    public static from(param0: Context): TransitionInflater;
}
