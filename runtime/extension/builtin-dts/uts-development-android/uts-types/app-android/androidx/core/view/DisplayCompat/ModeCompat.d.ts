import Mode from '../../../../android/view/Display/Mode';
import Point from '../../../../android/graphics/Point';
import Class from '../../../../java/lang/Class';
export default class ModeCompat {
    public static class: Class<ModeCompat>;
    public constructor(param0: Point);
    public constructor(param0: Mode, param1: boolean);
    public constructor(param0: Mode, param1: Point);
    public isNative(): boolean;
    public getPhysicalHeight(): number;
    public getPhysicalWidth(): number;
    public toMode(): Mode;
}
