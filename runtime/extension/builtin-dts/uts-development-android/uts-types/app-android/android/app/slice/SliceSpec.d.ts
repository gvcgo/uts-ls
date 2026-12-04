import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SliceSpec implements Parcelable {
    public static class: Class<SliceSpec>;
    public static CREATOR: Creator<any>;
    public constructor(param0: string, param1: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getType(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public canRender(param0: SliceSpec): boolean;
    public getRevision(): number;
    public describeContents(): number;
}
