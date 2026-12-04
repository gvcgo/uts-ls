import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class PageRange implements Parcelable {
    public static class: Class<PageRange>;
    public static CREATOR: Creator<any>;
    public static ALL_PAGES: PageRange;
    public constructor(param0: number, param1: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getStart(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getEnd(): number;
    public describeContents(): number;
    public hashCode(): number;
}
