import AnimatorListener from '../../../../../android/animation/Animator/AnimatorListener';
import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import Interpolator from '../../../../../android/view/animation/Interpolator';
import ObjectAnimator from '../../../../../android/animation/ObjectAnimator';
import WXAnimationBean from '../../../../../com/taobao/weex/ui/animation/WXAnimationBean';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
import BasicGraphicAction from '../../../../../com/taobao/weex/ui/action/BasicGraphicAction';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class GraphicActionAnimation extends BasicGraphicAction {
    public static class: Class<GraphicActionAnimation>;
    public constructor(param0: WXSDKInstance, param1: string, param2: string, param3: string);
    public constructor(param0: WXSDKInstance, param1: string, param2: WXAnimationBean, param3: string);
    public constructor(param0: WXSDKInstance, param1: string, param2: WXAnimationBean);
    public executeAction(): void;
}
