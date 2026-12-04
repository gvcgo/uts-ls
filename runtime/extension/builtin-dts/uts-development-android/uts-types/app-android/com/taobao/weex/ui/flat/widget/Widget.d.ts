import Rect from '../../../../../../android/graphics/Rect';
import BorderDrawable from '../../../../../../com/taobao/weex/ui/view/border/BorderDrawable';
import Canvas from '../../../../../../android/graphics/Canvas';
import Point from '../../../../../../android/graphics/Point';
import Class from '../../../../../../java/lang/Class';
export default interface Widget {
    static TAG: string;
    onDraw(param0: Canvas): void;
    setLayout(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: Point): void;
    getBorderBox(): Rect;
    setContentBox(param0: number, param1: number, param2: number, param3: number): void;
    getBackgroundAndBorder(): BorderDrawable;
    setBackgroundAndBorder(param0: BorderDrawable): void;
    draw(param0: Canvas): void;
    getLocInFlatContainer(): Point;
}
