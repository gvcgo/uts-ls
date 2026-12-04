import Parcelable from '../../android/os/Parcelable';
import Uri from '../../android/net/Uri';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import List from '../../java/util/List';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class ProxyInfo implements Parcelable {
    public static class: Class<ProxyInfo>;
    public static CREATOR: Creator<any>;
    public constructor(param0: ProxyInfo);
    public isValid(): boolean;
    public toString(): string;
    public getPort(): number;
    public equals(param0: Object): boolean;
    public getPacFileUrl(): Uri;
    public getExclusionList(): string[];
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getHost(): string;
    public hashCode(): number;
    public static buildPacProxy(param0: Uri): ProxyInfo;
    public static buildDirectProxy(param0: string, param1: number): ProxyInfo;
    public static buildPacProxy(param0: Uri, param1: number): ProxyInfo;
    public static buildDirectProxy(param0: string, param1: number, param2: List<any>): ProxyInfo;
}
