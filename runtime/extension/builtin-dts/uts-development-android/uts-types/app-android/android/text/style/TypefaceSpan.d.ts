import Typeface from '../../../android/graphics/Typeface';
import TextPaint from '../../../android/text/TextPaint';
import MetricAffectingSpan from '../../../android/text/style/MetricAffectingSpan';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import ParcelableSpan from '../../../android/text/ParcelableSpan';
export default class TypefaceSpan extends MetricAffectingSpan implements ParcelableSpan {
    public static class: Class<TypefaceSpan>;
    public constructor(param0: string);
    public constructor(param0: Parcel);
    public constructor(param0: Typeface);
    public updateDrawState(param0: TextPaint): void;
    public getSpanTypeId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public updateMeasureState(param0: TextPaint): void;
    public describeContents(): number;
    public getTypeface(): Typeface;
    public getFamily(): string;
}
