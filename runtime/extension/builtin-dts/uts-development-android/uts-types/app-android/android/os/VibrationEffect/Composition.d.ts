import VibrationEffect from '../../../android/os/VibrationEffect';
import Class from '../../../java/lang/Class';
export default class Composition {
    public static class: Class<Composition>;
    public static PRIMITIVE_SPIN: number;
    public static PRIMITIVE_QUICK_FALL: number;
    public static PRIMITIVE_THUD: number;
    public static PRIMITIVE_LOW_TICK: number;
    public static PRIMITIVE_SLOW_RISE: number;
    public static PRIMITIVE_TICK: number;
    public static PRIMITIVE_QUICK_RISE: number;
    public static PRIMITIVE_CLICK: number;
    public constructor();
    public addPrimitive(param0: number, param1: number): Composition;
    public addPrimitive(param0: number, param1: number, param2: number): Composition;
    public addPrimitive(param0: number): Composition;
    public compose(): VibrationEffect;
}
