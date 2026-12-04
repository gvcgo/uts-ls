import VSyncListener from '../../../com/taobao/weex/WeexFrameRateControl/VSyncListener';
import FrameCallback from '../../../android/view/Choreographer/FrameCallback';
import Class from '../../../java/lang/Class';
import Choreographer from '../../../android/view/Choreographer';
import WeakReference from '../../../java/lang/ref/WeakReference';
import Runnable from '../../../java/lang/Runnable';
export default class WeexFrameRateControl {
    public static class: Class<WeexFrameRateControl>;
    static VSyncListener: typeof VSyncListener;
    public constructor(param0: VSyncListener);
    public start(): void;
    public stop(): void;
}
