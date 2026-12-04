import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import SigningInfo from '../../../android/content/pm/SigningInfo';
export default class InstallSourceInfo implements Parcelable {
    public static class: Class<InstallSourceInfo>;
    public static CREATOR: Creator<any>;
    public constructor();
    public writeToParcel(param0: Parcel, param1: number): void;
    public getInitiatingPackageSigningInfo(): SigningInfo;
    public getInstallingPackageName(): string;
    public describeContents(): number;
    public getInitiatingPackageName(): string;
    public getOriginatingPackageName(): string;
}
