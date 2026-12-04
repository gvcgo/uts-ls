import { Alignment } from '../../../../android/text/Layout/Alignment';
import Class from '../../../../java/lang/Class';
import AlignmentSpan from '../../../../android/text/style/AlignmentSpan';
import Parcel from '../../../../android/os/Parcel';
import ParcelableSpan from '../../../../android/text/ParcelableSpan';
export default class Standard implements AlignmentSpan, ParcelableSpan {
    public static class: Class<Standard>;
    public constructor(param0: Parcel);
    public constructor(param0: Alignment);
    public getSpanTypeId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getAlignment(): Alignment;
    public describeContents(): number;
}
