import FrameCallback from '../../android/view/Choreographer/FrameCallback';
import Class from '../../java/lang/Class';
export default class Choreographer {
    public static class: Class<Choreographer>;
    static FrameCallback: typeof FrameCallback;
    public postFrameCallback(param0: FrameCallback): void;
    public postFrameCallbackDelayed(param0: FrameCallback, param1: number): void;
    public removeFrameCallback(param0: FrameCallback): void;
    public static getInstance(): Choreographer;
}
