import Parcelable from '../../android/os/Parcelable';
import InputDevice from '../../android/view/InputDevice';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
export default class InputEvent implements Parcelable {
    public static class: Class<InputEvent>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getSource(): number;
    public isFromSource(param0: number): boolean;
    public getDevice(): InputDevice;
    public getEventTime(): number;
    public getDeviceId(): number;
    public describeContents(): number;
}
