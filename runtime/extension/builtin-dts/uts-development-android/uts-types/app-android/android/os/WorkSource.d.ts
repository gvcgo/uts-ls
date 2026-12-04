import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class WorkSource implements Parcelable {
    public static class: Class<WorkSource>;
    public static CREATOR: Creator<any>;
    public constructor();
    public constructor(param0: WorkSource);
    public add(param0: WorkSource): boolean;
    public toString(): string;
    public equals(param0: Object): boolean;
    public set(param0: WorkSource): void;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public clear(): void;
    public diff(param0: WorkSource): boolean;
    public remove(param0: WorkSource): boolean;
    public hashCode(): number;
}
