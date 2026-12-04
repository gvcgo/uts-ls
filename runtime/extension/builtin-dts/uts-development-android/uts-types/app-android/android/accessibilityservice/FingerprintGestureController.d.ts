import Handler from '../../android/os/Handler';
import FingerprintGestureCallback from '../../android/accessibilityservice/FingerprintGestureController/FingerprintGestureCallback';
import Class from '../../java/lang/Class';
export default class FingerprintGestureController {
    public static class: Class<FingerprintGestureController>;
    public static FINGERPRINT_GESTURE_SWIPE_DOWN: number;
    public static FINGERPRINT_GESTURE_SWIPE_UP: number;
    public static FINGERPRINT_GESTURE_SWIPE_RIGHT: number;
    public static FINGERPRINT_GESTURE_SWIPE_LEFT: number;
    static FingerprintGestureCallback: typeof FingerprintGestureCallback;
    public constructor();
    public isGestureDetectionAvailable(): boolean;
    public unregisterFingerprintGestureCallback(param0: FingerprintGestureCallback): void;
    public registerFingerprintGestureCallback(param0: FingerprintGestureCallback, param1: Handler): void;
}
