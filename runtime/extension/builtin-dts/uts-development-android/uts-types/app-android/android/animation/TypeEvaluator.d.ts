import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface TypeEvaluator<T> {
    evaluate(param0: number, param1: Object, param2: Object): Object;
}
