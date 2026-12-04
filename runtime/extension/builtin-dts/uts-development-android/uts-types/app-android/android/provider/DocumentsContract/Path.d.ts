import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class Path implements Parcelable {
    public static class: Class<Path>;
    public static CREATOR: Creator<any>;
    public constructor(param0: string, param1: List<any>);
    public toString(): string;
    public getPath(): List<any>;
    public equals(param0: Object): boolean;
    public getRootId(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
