import TypeEvaluator from '../../android/animation/TypeEvaluator';
import Float from '../../java/lang/Float';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Number from '../../java/lang/Number';
export default class FloatEvaluator implements TypeEvaluator {
    public static class: Class<FloatEvaluator>;
    public constructor();
    public evaluate(param0: number, param1: Number, param2: Number): Float;
    public evaluate(param0: number, param1: Object, param2: Object): Object;
}
