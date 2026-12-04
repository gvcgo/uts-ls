import Context from '../../android/content/Context';
import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import Builder from '../../android/content/AttributionSource/Builder';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class AttributionSource implements Parcelable {
    public static class: Class<AttributionSource>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getNext(): AttributionSource;
    public isTrusted(param0: Context): boolean;
    public enforceCallingUid(): void;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getAttributionTag(): string;
    public getUid(): number;
    public checkCallingUid(): boolean;
    public getPackageName(): string;
    public hashCode(): number;
}
