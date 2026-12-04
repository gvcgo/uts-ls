import Cloneable from '../../../java/lang/Cloneable';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import Serializable from '../../../java/io/Serializable';
export default class SipProfile implements Parcelable, Serializable, Cloneable {
    public static class: Class<SipProfile>;
    public static CREATOR: Creator<any>;
    public getUserName(): string;
    public getPort(): number;
    public getProfileName(): string;
    public getSendKeepAlive(): boolean;
    public getProxyAddress(): string;
    public describeContents(): number;
    public getDisplayName(): string;
    public setCallingUid(param0: number): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getAuthUserName(): string;
    public getUriString(): string;
    public getAutoRegistration(): boolean;
    public getPassword(): string;
    public getSipDomain(): string;
    public getProtocol(): string;
}
