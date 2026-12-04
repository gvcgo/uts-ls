import Rect from '../../../../../../android/graphics/Rect';
import Widget from '../../../../../../com/taobao/weex/ui/flat/widget/Widget';
import BorderDrawable from '../../../../../../com/taobao/weex/ui/view/border/BorderDrawable';
import FlatGUIContext from '../../../../../../com/taobao/weex/ui/flat/FlatGUIContext';
import Canvas from '../../../../../../android/graphics/Canvas';
import Point from '../../../../../../android/graphics/Point';
import Class from '../../../../../../java/lang/Class';
import Drawable from '../../../../../../android/graphics/drawable/Drawable';
export default class BaseWidget implements Widget {
    public static class: Class<BaseWidget>;
    public constructor(param0: FlatGUIContext);
    public setBackgroundAndBorder(param0: BorderDrawable): void;
    protected invalidate(): void;
    public draw(param0: Canvas): void;
    public setLayout(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: Point): void;
    public getBorderBox(): Rect;
    public setContentBox(param0: number, param1: number, param2: number, param3: number): void;
    public getBackgroundAndBorder(): BorderDrawable;
    public getLocInFlatContainer(): Point;
    protected setCallback(param0: Drawable): void;
}
