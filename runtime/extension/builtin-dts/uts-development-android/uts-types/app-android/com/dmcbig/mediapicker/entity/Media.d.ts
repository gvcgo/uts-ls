import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class Media implements Parcelable {
    public static class: Class<Media>;
    public extension: string;
    public size: number;
    public time: number;
    public id: number;
    public name: string;
    public path: string;
    public parentDir: string;
    public mediaType: number;
    public static CREATOR: Creator<any>;
    public constructor(param0: string, param1: string, param2: number, param3: number, param4: number, param5: number, param6: string);
    protected constructor(param0: Parcel);
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
