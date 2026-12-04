import InputDeviceListener from '../../../android/hardware/input/InputManager/InputDeviceListener';
import VerifiedInputEvent from '../../../android/view/VerifiedInputEvent';
import InputDevice from '../../../android/view/InputDevice';
import InputEvent from '../../../android/view/InputEvent';
import Handler from '../../../android/os/Handler';
import Class from '../../../java/lang/Class';
export default class InputManager {
    public static class: Class<InputManager>;
    public static ACTION_QUERY_KEYBOARD_LAYOUTS: string;
    public static META_DATA_KEYBOARD_LAYOUTS: string;
    static InputDeviceListener: typeof InputDeviceListener;
    public getMaximumObscuringOpacityForTouch(): number;
    public getInputDeviceIds(): number[];
    public verifyInputEvent(param0: InputEvent): VerifiedInputEvent;
    public getInputDevice(param0: number): InputDevice;
    public registerInputDeviceListener(param0: InputDeviceListener, param1: Handler): void;
    public unregisterInputDeviceListener(param0: InputDeviceListener): void;
}
