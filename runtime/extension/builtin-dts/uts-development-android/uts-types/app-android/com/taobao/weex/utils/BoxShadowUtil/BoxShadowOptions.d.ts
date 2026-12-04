import Rect from '../../../../../android/graphics/Rect';
import List from '../../../../../java/util/List';
import PointF from '../../../../../android/graphics/PointF';
import 1 from '../../../../../com/taobao/weex/utils/BoxShadowUtil/1';
import Class from '../../../../../java/lang/Class';
export default class BoxShadowOptions {
    public static class: Class<BoxShadowOptions>;
    public blur: number;
    public viewHeight: number;
    public color: number;
    public spread: number;
    public viewWidth: number;
    public hShadow: number;
    public isInset: boolean;
    public topLeft: PointF;
    public radii: number[];
    public vShadow: number;
    public constructor(param0: number, param1: any);
    public toString(): string;
    public getTargetCanvasRect(): Rect;
    public scale(param0: number): BoxShadowOptions;
}
