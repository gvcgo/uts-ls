import Context from '../../android/content/Context';
import AttributeSet from '../../android/util/AttributeSet';
import View from '../../android/view/View';
import Canvas from '../../android/graphics/Canvas';
import Class from '../../java/lang/Class';
export default class Space extends View {
    public static class: Class<Space>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public constructor(param0: Context, param1: AttributeSet);
    protected onMeasure(param0: number, param1: number): void;
    public draw(param0: Canvas): void;
}
