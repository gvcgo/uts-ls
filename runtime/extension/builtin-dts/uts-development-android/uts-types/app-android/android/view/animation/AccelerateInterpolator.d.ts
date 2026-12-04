import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import Class from '../../../java/lang/Class';
import BaseInterpolator from '../../../android/view/animation/BaseInterpolator';
export default class AccelerateInterpolator extends BaseInterpolator {
    public static class: Class<AccelerateInterpolator>;
    public constructor();
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: number);
    public getInterpolation(param0: number): number;
}
