import Class from '../../../../java/lang/Class';
export default interface InputDeviceListener {
    onInputDeviceRemoved(param0: number): void;
    onInputDeviceAdded(param0: number): void;
    onInputDeviceChanged(param0: number): void;
}
