import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import LayoutInflater from '../../../android/view/LayoutInflater';
import View from '../../../android/view/View';
import Canvas from '../../../android/graphics/Canvas';
import Class from '../../../java/lang/Class';
import WeakReference from '../../../java/lang/ref/WeakReference';
import OnInflateListener from '../../../androidx/appcompat/widget/ViewStubCompat/OnInflateListener';
export default class ViewStubCompat extends View {
    public static class: Class<ViewStubCompat>;
    static OnInflateListener: typeof OnInflateListener;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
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
    protected onMeasure(param0: number, param1: number): void;
    public setOnInflateListener(param0: OnInflateListener): void;
}
