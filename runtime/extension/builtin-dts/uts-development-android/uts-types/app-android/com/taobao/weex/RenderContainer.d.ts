import Context from '../../../android/content/Context';
import WeexFrameRateControl from '../../../com/taobao/weex/WeexFrameRateControl';
import AttributeSet from '../../../android/util/AttributeSet';
import VSyncListener from '../../../com/taobao/weex/WeexFrameRateControl/VSyncListener';
import WXAbstractRenderContainer from '../../../com/taobao/weex/render/WXAbstractRenderContainer';
import Class from '../../../java/lang/Class';
export default class RenderContainer extends WXAbstractRenderContainer implements VSyncListener {
    public static class: Class<RenderContainer>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    protected onDetachedFromWindow(): void;
    public OnVSync(): void;
    public onAttachedToWindow(): void;
    public dispatchWindowVisibilityChanged(param0: number): void;
}
