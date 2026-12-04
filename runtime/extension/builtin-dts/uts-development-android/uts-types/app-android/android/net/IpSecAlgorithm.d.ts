import Parcelable from '../../android/os/Parcelable';
import Set from '../../java/util/Set';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class IpSecAlgorithm implements Parcelable {
    public static class: Class<IpSecAlgorithm>;
    public static AUTH_HMAC_SHA512: string;
    public static CRYPT_AES_CBC: string;
    public static CREATOR: Creator<any>;
    public static AUTH_HMAC_SHA384: string;
    public static AUTH_HMAC_SHA256: string;
    public static AUTH_CRYPT_CHACHA20_POLY1305: string;
    public static AUTH_AES_XCBC: string;
    public static AUTH_AES_CMAC: string;
    public static AUTH_CRYPT_AES_GCM: string;
    public static AUTH_HMAC_SHA1: string;
    public static CRYPT_AES_CTR: string;
    public static AUTH_HMAC_MD5: string;
    public constructor(param0: string, param1: number[], param2: number);
    public constructor(param0: string, param1: number[]);
    public toString(): string;
    public getName(): string;
    public describeContents(): number;
    public getTruncationLengthBits(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getKey(): number[];
    public static getSupportedAlgorithms(): Set<any>;
}
