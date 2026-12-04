import CharSequence from '../../../../java/lang/CharSequence';
import Layout from '../../../../android/text/Layout';
import LeadingMarginSpan from '../../../../android/text/style/LeadingMarginSpan';
import Canvas from '../../../../android/graphics/Canvas';
import Paint from '../../../../android/graphics/Paint';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
import ParcelableSpan from '../../../../android/text/ParcelableSpan';
export default class Standard implements LeadingMarginSpan, ParcelableSpan {
    public static class: Class<Standard>;
    public constructor(param0: number, param1: number);
    public constructor(param0: number);
    public constructor(param0: Parcel);
    public getSpanTypeId(): number;
    public drawLeadingMargin(param0: Canvas, param1: Paint, param2: number, param3: number, param4: number, param5: number, param6: number, param7: CharSequence, param8: number, param9: number, param10: boolean, param11: Layout): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getLeadingMargin(param0: boolean): number;
    public describeContents(): number;
}
