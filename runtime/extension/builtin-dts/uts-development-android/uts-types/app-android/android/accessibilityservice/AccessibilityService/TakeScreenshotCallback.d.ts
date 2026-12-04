import ScreenshotResult from '../../../android/accessibilityservice/AccessibilityService/ScreenshotResult';
import Class from '../../../java/lang/Class';
export default interface TakeScreenshotCallback {
    onFailure(param0: number): void;
    onSuccess(param0: ScreenshotResult): void;
}
