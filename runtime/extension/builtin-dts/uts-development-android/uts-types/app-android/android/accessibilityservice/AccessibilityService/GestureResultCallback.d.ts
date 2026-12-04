import GestureDescription from '../../../android/accessibilityservice/GestureDescription';
import Class from '../../../java/lang/Class';
export default class GestureResultCallback {
    public static class: Class<GestureResultCallback>;
    public constructor();
    public onCancelled(param0: GestureDescription): void;
    public onCompleted(param0: GestureDescription): void;
}
