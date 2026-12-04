import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SurfacePackage implements Parcelable {
    public static class: Class<SurfacePackage>;
    public static CREATOR: Creator<any>;
    public constructor(param0: SurfacePackage);
    public writeToParcel(param0: Parcel, param1: number): void;
    public release(): void;
    public describeContents(): number;
}
