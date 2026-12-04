import Class from '../../../java/lang/Class';
import Transition from '../../../android/transition/Transition';
export default interface TransitionListener {
    onTransitionResume(param0: Transition): void;
    onTransitionCancel(param0: Transition): void;
    onTransitionPause(param0: Transition): void;
    onTransitionEnd(param0: Transition): void;
    onTransitionStart(param0: Transition): void;
}
