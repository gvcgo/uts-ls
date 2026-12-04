import Context from '../../android/content/Context';
import AttributeSet from '../../android/util/AttributeSet';
import LayoutInflater from '../../android/view/LayoutInflater';
import View from '../../android/view/View';
import Canvas from '../../android/graphics/Canvas';
import Class from '../../java/lang/Class';
import OnInflateListener from '../../android/view/ViewStub/OnInflateListener';
export default class ViewStub extends View {
    public static class: Class<ViewStub>;
    static OnInflateListener: typeof OnInflateListener;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public constructor(param0: Context, param1: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public inflate(): View;
    public setLayoutInflater(param0: LayoutInflater): void;
    public getLayoutInflater(): LayoutInflater;
    protected dispatchDraw(param0: Canvas): void;
    public setInflatedId(param0: number): void;
    public draw(param0: Canvas): void;
    public getInflatedId(): number;
    public setLayoutResource(param0: number): void;
    public setVisibility(param0: number): void;
    public getLayoutResource(): number;
    public setOnInflateListener(param0: OnInflateListener): void;
    protected onMeasure(param0: number, param1: number): void;
}
