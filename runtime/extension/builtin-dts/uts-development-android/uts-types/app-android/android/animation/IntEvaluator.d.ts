import TypeEvaluator from '../../android/animation/TypeEvaluator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Integer from '../../java/lang/Integer';
export default class IntEvaluator implements TypeEvaluator {
    public static class: Class<IntEvaluator>;
    public constructor();
    public evaluate(param0: number, param1: Object, param2: Object): Object;
    public evaluate(param0: number, param1: Integer, param2: Integer): Integer;
}
