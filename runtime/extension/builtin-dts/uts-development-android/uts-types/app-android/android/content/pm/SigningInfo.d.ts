import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import Signature from '../../../android/content/pm/Signature';
export default class SigningInfo implements Parcelable {
    public static class: Class<SigningInfo>;
    public static CREATOR: Creator<any>;
    public constructor();
    public constructor(param0: SigningInfo);
    public getSigningCertificateHistory(): Signature[];
    public writeToParcel(param0: Parcel, param1: number): void;
    public getApkContentsSigners(): Signature[];
    public describeContents(): number;
    public hasMultipleSigners(): boolean;
    public hasPastSigningCertificates(): boolean;
}
