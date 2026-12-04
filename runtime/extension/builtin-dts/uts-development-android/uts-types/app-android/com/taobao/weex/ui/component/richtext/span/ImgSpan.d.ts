import CharSequence from '../../../../../../../java/lang/CharSequence';
import Drawable from '../../../../../../../android/graphics/drawable/Drawable';
import FontMetricsInt from '../../../../../../../android/graphics/Paint/FontMetricsInt';
import StaticTarget from '../../../../../../../com/taobao/weex/adapter/IDrawableLoader/StaticTarget';
import View from '../../../../../../../android/view/View';
import Canvas from '../../../../../../../android/graphics/Canvas';
import Paint from '../../../../../../../android/graphics/Paint';
import Class from '../../../../../../../java/lang/Class';
import ReplacementSpan from '../../../../../../../android/text/style/ReplacementSpan';
export default class ImgSpan extends ReplacementSpan implements StaticTarget {
    public static class: Class<ImgSpan>;
    public constructor(param0: number, param1: number, param2: string, param3: string);
    public setDrawable(param0: Drawable, param1: boolean): void;
    public draw(param0: Canvas, param1: CharSequence, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: Paint): void;
    public getSize(param0: Paint, param1: CharSequence, param2: number, param3: number, param4: FontMetricsInt): number;
    public setView(param0: View): void;
}
