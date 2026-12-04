import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import MidiDeviceInfo from '../../../android/media/midi/MidiDeviceInfo';
import Parcel from '../../../android/os/Parcel';
export default class MidiDeviceStatus implements Parcelable {
    public static class: Class<MidiDeviceStatus>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getDeviceInfo(): MidiDeviceInfo;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getOutputPortOpenCount(param0: number): number;
    public describeContents(): number;
    public isInputPortOpen(param0: number): boolean;
}
