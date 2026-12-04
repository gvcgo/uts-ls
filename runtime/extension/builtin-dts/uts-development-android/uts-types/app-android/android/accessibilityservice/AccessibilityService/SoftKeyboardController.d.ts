import OnShowModeChangedListener from '../../../android/accessibilityservice/AccessibilityService/SoftKeyboardController/OnShowModeChangedListener';
import Handler from '../../../android/os/Handler';
import Class from '../../../java/lang/Class';
export default class SoftKeyboardController {
    public static class: Class<SoftKeyboardController>;
    static OnShowModeChangedListener: typeof OnShowModeChangedListener;
    public constructor();
    public addOnShowModeChangedListener(param0: OnShowModeChangedListener): void;
    public removeOnShowModeChangedListener(param0: OnShowModeChangedListener): boolean;
    public setShowMode(param0: number): boolean;
    public getShowMode(): number;
    public addOnShowModeChangedListener(param0: OnShowModeChangedListener, param1: Handler): void;
    public switchToInputMethod(param0: string): boolean;
}
