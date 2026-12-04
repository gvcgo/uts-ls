import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ProcessErrorStateInfo implements Parcelable {
    public static class: Class<ProcessErrorStateInfo>;
    public tag: string;
    public uid: number;
    public longMsg: string;
    public crashData: number[];
    public processName: string;
    public condition: number;
    public stackTrace: string;
    public pid: number;
    public shortMsg: string;
    public static CREATOR: Creator<any>;
    public static NO_ERROR: number;
    public static CRASHED: number;
    public static NOT_RESPONDING: number;
    public constructor();
    public describeContents(): number;
    public readFromParcel(param0: Parcel): void;
    public writeToParcel(param0: Parcel, param1: number): void;
}
