import WXModule from '../../../../../com/taobao/weex/common/WXModule';
import AnimationHolder from '../../../../../com/taobao/weex/ui/animation/WXAnimationModule/AnimationHolder';
import Class from '../../../../../java/lang/Class';
export default class WXAnimationModule extends WXModule {
    public static class: Class<WXAnimationModule>;
    static AnimationHolder: typeof AnimationHolder;
    public constructor();
    public transition(param0: string, param1: string, param2: string): void;
}
