import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
import ParcelableSpan from '../../android/text/ParcelableSpan';
export default class Annotation implements ParcelableSpan {
    public static class: Class<Annotation>;
    public constructor(param0: Parcel);
    public constructor(param0: string, param1: string);
    public getValue(): string;
    public getSpanTypeId(): number;
    public getKey(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
