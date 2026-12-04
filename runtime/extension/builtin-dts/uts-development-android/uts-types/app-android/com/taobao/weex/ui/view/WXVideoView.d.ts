import Context from '../../../../../android/content/Context';
import WXGestureObservable from '../../../../../com/taobao/weex/ui/view/gesture/WXGestureObservable';
import WXGesture from '../../../../../com/taobao/weex/ui/view/gesture/WXGesture';
import MotionEvent from '../../../../../android/view/MotionEvent';
import Wrapper from '../../../../../com/taobao/weex/ui/view/WXVideoView/Wrapper';
import Class from '../../../../../java/lang/Class';
import VideoPlayListener from '../../../../../com/taobao/weex/ui/view/WXVideoView/VideoPlayListener';
import VideoView from '../../../../../android/widget/VideoView';
export default class WXVideoView extends VideoView implements WXGestureObservable {
    public static class: Class<WXVideoView>;
    static Wrapper: typeof Wrapper;
    static VideoPlayListener: typeof VideoPlayListener;
    public constructor(param0: Context);
    public registerGestureListener(param0: WXGesture): void;
    public pause(): void;
    public getGestureListener(): WXGesture;
    public setOnVideoPauseListener(param0: VideoPlayListener): void;
    public start(): void;
    public onTouchEvent(param0: MotionEvent): boolean;
}
