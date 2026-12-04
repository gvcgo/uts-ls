import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class CameraCapabilities implements Parcelable {
    public static class: Class<CameraCapabilities>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: number);
    public constructor(param0: number, param1: number, param2: boolean, param3: number);
    public getWidth(): number;
    public getMaxZoom(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getHeight(): number;
    public describeContents(): number;
    public isZoomSupported(): boolean;
}
