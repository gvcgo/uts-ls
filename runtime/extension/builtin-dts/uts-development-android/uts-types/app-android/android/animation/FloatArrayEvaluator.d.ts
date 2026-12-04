import TypeEvaluator from '../../android/animation/TypeEvaluator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class FloatArrayEvaluator implements TypeEvaluator {
    public static class: Class<FloatArrayEvaluator>;
    public constructor();
    public constructor(param0: number[]);
    public evaluate(param0: number, param1: Object, param2: Object): Object;
    public evaluate(param0: number, param1: number[], param2: number[]): number[];
}
