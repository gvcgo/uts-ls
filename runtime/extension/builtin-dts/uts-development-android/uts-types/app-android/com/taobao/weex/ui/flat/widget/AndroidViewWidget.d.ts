import Destroyable from '../../../../../../com/taobao/weex/common/Destroyable';
import BorderDrawable from '../../../../../../com/taobao/weex/ui/view/border/BorderDrawable';
import FlatGUIContext from '../../../../../../com/taobao/weex/ui/flat/FlatGUIContext';
import View from '../../../../../../android/view/View';
import Canvas from '../../../../../../android/graphics/Canvas';
import Point from '../../../../../../android/graphics/Point';
import Class from '../../../../../../java/lang/Class';
import BaseWidget from '../../../../../../com/taobao/weex/ui/flat/widget/BaseWidget';
export default class AndroidViewWidget extends BaseWidget implements Destroyable {
    public static class: Class<AndroidViewWidget>;
    public constructor(param0: FlatGUIContext);
    public onDraw(param0: Canvas): void;
    public getView(): View;
    public setLayout(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: Point): void;
    public setContentBox(param0: number, param1: number, param2: number, param3: number): void;
    public setContentView(param0: View): void;
    public destroy(): void;
    public invalidate(): void;
    public setBackgroundAndBorder(param0: BorderDrawable): void;
}
