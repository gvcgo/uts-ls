import Parcelable from '../../../../../../android/os/Parcelable';
import Creator from '../../../../../../android/os/Parcelable/Creator';
import Parcel from '../../../../../../android/os/Parcel';
import Object from '../../../../../../java/lang/Object';
import Class from '../../../../../../java/lang/Class';
export default class CertificateCredential implements Parcelable {
    public static class: Class<CertificateCredential>;
    public static CREATOR: Creator<any>;
    public constructor();
    public constructor(param0: CertificateCredential);
    public setCertSha256Fingerprint(param0: number[]): void;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getCertType(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCertSha256Fingerprint(): number[];
    public describeContents(): number;
    public setCertType(param0: string): void;
    public hashCode(): number;
}
