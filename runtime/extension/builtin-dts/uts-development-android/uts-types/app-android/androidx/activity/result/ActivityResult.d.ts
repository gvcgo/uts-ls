import Parcelable from '../../../android/os/Parcelable';
import Intent from '../../../android/content/Intent';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ActivityResult implements Parcelable {
    public static class: Class<ActivityResult>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: Intent);
    public constructor(param0: Parcel);
    public toString(): string;
    public getResultCode(): number;
    public getData(): Intent;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public static resultCodeToString(param0: number): string;
}
