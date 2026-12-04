import Builder from '../../android/security/AppUriAuthenticationPolicy/Builder';
import Parcelable from '../../android/os/Parcelable';
import Map from '../../java/util/Map';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class AppUriAuthenticationPolicy implements Parcelable {
    public static class: Class<AppUriAuthenticationPolicy>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getAppAndUriMappings(): Map<any, any>;
    public describeContents(): number;
    public hashCode(): number;
}
