import Rect from '../../../android/graphics/Rect';
import Class from '../../../java/lang/Class';
export default class GravityCompat {
    public static class: Class<GravityCompat>;
    public static RELATIVE_HORIZONTAL_GRAVITY_MASK: number;
    public static END: number;
    public static START: number;
    public static RELATIVE_LAYOUT_DIRECTION: number;
    public static applyDisplay(param0: number, param1: Rect, param2: Rect, param3: number): void;
    public static apply(param0: number, param1: number, param2: number, param3: Rect, param4: number, param5: number, param6: Rect, param7: number): void;
    public static apply(param0: number, param1: number, param2: number, param3: Rect, param4: Rect, param5: number): void;
    public static getAbsoluteGravity(param0: number, param1: number): number;
}
