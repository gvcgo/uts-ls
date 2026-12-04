import TextPaint from '../../../android/text/TextPaint';
import MetricAffectingSpan from '../../../android/text/style/MetricAffectingSpan';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import ParcelableSpan from '../../../android/text/ParcelableSpan';
export default class RelativeSizeSpan extends MetricAffectingSpan implements ParcelableSpan {
    public static class: Class<RelativeSizeSpan>;
    public constructor(param0: Parcel);
    public constructor(param0: number);
    public updateDrawState(param0: TextPaint): void;
    public getSpanTypeId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getSizeChange(): number;
    public updateMeasureState(param0: TextPaint): void;
    public describeContents(): number;
}
