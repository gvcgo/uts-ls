import TypeEvaluator from '../../android/animation/TypeEvaluator';
import Rect from '../../android/graphics/Rect';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class RectEvaluator implements TypeEvaluator {
    public static class: Class<RectEvaluator>;
    public constructor();
    public constructor(param0: Rect);
    public evaluate(param0: number, param1: Rect, param2: Rect): Rect;
    public evaluate(param0: number, param1: Object, param2: Object): Object;
}
