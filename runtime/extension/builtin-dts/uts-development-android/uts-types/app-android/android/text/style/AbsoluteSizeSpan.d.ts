import TextPaint from '../../../android/text/TextPaint';
import MetricAffectingSpan from '../../../android/text/style/MetricAffectingSpan';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import ParcelableSpan from '../../../android/text/ParcelableSpan';
export default class AbsoluteSizeSpan extends MetricAffectingSpan implements ParcelableSpan {
    public static class: Class<AbsoluteSizeSpan>;
    public constructor(param0: number);
    public constructor(param0: number, param1: boolean);
    public constructor(param0: Parcel);
    public getSize(): number;
    public updateDrawState(param0: TextPaint): void;
    public getSpanTypeId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getDip(): boolean;
    public updateMeasureState(param0: TextPaint): void;
    public describeContents(): number;
}
