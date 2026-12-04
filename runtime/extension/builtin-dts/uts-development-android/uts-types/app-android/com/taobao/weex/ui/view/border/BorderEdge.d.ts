import BorderCorner from '../../../../../../com/taobao/weex/ui/view/border/BorderCorner';
import Canvas from '../../../../../../android/graphics/Canvas';
import Paint from '../../../../../../android/graphics/Paint';
import Class from '../../../../../../java/lang/Class';
import { EDGE } from '../../../../../../com/taobao/weex/dom/CSSShorthand/EDGE';
export default class BorderEdge {
    public static class: Class<BorderEdge>;
    public constructor();
    public set(param0: BorderCorner, param1: BorderCorner, param2: number, param3: EDGE): BorderEdge;
    public getBorderWidth(): number;
    public getEdge(): EDGE;
    public drawEdge(param0: Canvas, param1: Paint): void;
}
