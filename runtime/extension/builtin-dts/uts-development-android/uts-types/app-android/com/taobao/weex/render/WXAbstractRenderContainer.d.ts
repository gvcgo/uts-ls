import Context from '../../../../android/content/Context';
import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import AttributeSet from '../../../../android/util/AttributeSet';
import MotionEvent from '../../../../android/view/MotionEvent';
import FrameLayout from '../../../../android/widget/FrameLayout';
import Class from '../../../../java/lang/Class';
import WeakReference from '../../../../java/lang/ref/WeakReference';
export default class WXAbstractRenderContainer extends FrameLayout {
    public static class: Class<WXAbstractRenderContainer>;
    protected mHasConsumeEvent: boolean;
    protected mSDKInstance: WeakReference<any>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public createInstanceRenderView(param0: string): void;
    public hasConsumeEvent(): boolean;
    public setSDKInstance(param0: WXSDKInstance): void;
    protected onSizeChanged(param0: number, param1: number, param2: number, param3: number): void;
    public dispatchTouchEvent(param0: MotionEvent): boolean;
}
