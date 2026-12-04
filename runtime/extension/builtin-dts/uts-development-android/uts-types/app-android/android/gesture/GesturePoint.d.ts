import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class GesturePoint {
    public static class: Class<GesturePoint>;
    public timestamp: number;
    public x: number;
    public y: number;
    public constructor(param0: number, param1: number, param2: number);
    public clone(): Object;
}
