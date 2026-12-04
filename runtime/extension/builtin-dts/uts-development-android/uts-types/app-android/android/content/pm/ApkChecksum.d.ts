import Certificate from '../../../java/security/cert/Certificate';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ApkChecksum implements Parcelable {
    public static class: Class<ApkChecksum>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getSplitName(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getInstallerCertificate(): Certificate;
    public getType(): number;
    public getValue(): number[];
    public getInstallerPackageName(): string;
    public describeContents(): number;
}
