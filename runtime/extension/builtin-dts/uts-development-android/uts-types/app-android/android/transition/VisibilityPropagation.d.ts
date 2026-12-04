import TransitionPropagation from '../../android/transition/TransitionPropagation';
import TransitionValues from '../../android/transition/TransitionValues';
import Class from '../../java/lang/Class';
export default class VisibilityPropagation extends TransitionPropagation {
    public static class: Class<VisibilityPropagation>;
    public constructor();
    public getViewY(param0: TransitionValues): number;
    public captureValues(param0: TransitionValues): void;
    public getViewVisibility(param0: TransitionValues): number;
    public getViewX(param0: TransitionValues): number;
    public getPropagationProperties(): string[];
}
