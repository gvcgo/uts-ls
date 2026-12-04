import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class CaptivePortal implements Parcelable {
    public static class: Class<CaptivePortal>;
    public static CREATOR: Creator<any>;
    public constructor();
    public writeToParcel(param0: Parcel, param1: number): void;
    public reportCaptivePortalDismissed(): void;
    public ignoreNetwork(): void;
    public describeContents(): number;
}
