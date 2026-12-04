import MagnificationController from '../../../../android/accessibilityservice/AccessibilityService/MagnificationController';
import Class from '../../../../java/lang/Class';
import Region from '../../../../android/graphics/Region';
export default interface OnMagnificationChangedListener {
    onMagnificationChanged(param0: MagnificationController, param1: Region, param2: number, param3: number, param4: number): void;
}
