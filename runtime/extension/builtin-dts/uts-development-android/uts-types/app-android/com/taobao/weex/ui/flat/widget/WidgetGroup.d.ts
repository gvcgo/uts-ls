import List from '../../../../../../java/util/List';
import BorderDrawable from '../../../../../../com/taobao/weex/ui/view/border/BorderDrawable';
import FlatGUIContext from '../../../../../../com/taobao/weex/ui/flat/FlatGUIContext';
import Canvas from '../../../../../../android/graphics/Canvas';
import Point from '../../../../../../android/graphics/Point';
import Class from '../../../../../../java/lang/Class';
import BaseWidget from '../../../../../../com/taobao/weex/ui/flat/widget/BaseWidget';
export default class WidgetGroup extends BaseWidget {
    public static class: Class<WidgetGroup>;
    public constructor(param0: FlatGUIContext);
    public onDraw(param0: Canvas): void;
    public setLayout(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: Point): void;
    public setContentBox(param0: number, param1: number, param2: number, param3: number): void;
    public setBackgroundAndBorder(param0: BorderDrawable): void;
    public replaceAll(param0: List<any>): void;
    public getChildren(): List<any>;
}
