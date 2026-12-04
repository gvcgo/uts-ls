import SoftKeyboardController from '../../../../android/accessibilityservice/AccessibilityService/SoftKeyboardController';
import Class from '../../../../java/lang/Class';
export default interface OnShowModeChangedListener {
    onShowModeChanged(param0: SoftKeyboardController, param1: number): void;
}
