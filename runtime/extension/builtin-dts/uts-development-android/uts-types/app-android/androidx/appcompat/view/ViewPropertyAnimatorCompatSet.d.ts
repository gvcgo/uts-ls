import ViewPropertyAnimatorCompat from '../../../androidx/core/view/ViewPropertyAnimatorCompat';
import ViewPropertyAnimatorListener from '../../../androidx/core/view/ViewPropertyAnimatorListener';
import ViewPropertyAnimatorListenerAdapter from '../../../androidx/core/view/ViewPropertyAnimatorListenerAdapter';
import Interpolator from '../../../android/view/animation/Interpolator';
import Class from '../../../java/lang/Class';
import ArrayList from '../../../java/util/ArrayList';
export default class ViewPropertyAnimatorCompatSet {
    public static class: Class<ViewPropertyAnimatorCompatSet>;
    public mAnimators: ArrayList<any>;
    public mListener: ViewPropertyAnimatorListener;
    public constructor();
    public onAnimationsEnded(): void;
    public start(): void;
    public setInterpolator(param0: Interpolator): ViewPropertyAnimatorCompatSet;
    public setListener(param0: ViewPropertyAnimatorListener): ViewPropertyAnimatorCompatSet;
    public play(param0: ViewPropertyAnimatorCompat): ViewPropertyAnimatorCompatSet;
    public playSequentially(param0: ViewPropertyAnimatorCompat, param1: ViewPropertyAnimatorCompat): ViewPropertyAnimatorCompatSet;
    public setDuration(param0: number): ViewPropertyAnimatorCompatSet;
    public cancel(): void;
}
