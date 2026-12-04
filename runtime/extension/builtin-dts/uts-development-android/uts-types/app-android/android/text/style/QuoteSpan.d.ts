import CharSequence from '../../../java/lang/CharSequence';
import Layout from '../../../android/text/Layout';
import LeadingMarginSpan from '../../../android/text/style/LeadingMarginSpan';
import Canvas from '../../../android/graphics/Canvas';
import Paint from '../../../android/graphics/Paint';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import ParcelableSpan from '../../../android/text/ParcelableSpan';
export default class QuoteSpan implements LeadingMarginSpan, ParcelableSpan {
    public static class: Class<QuoteSpan>;
    public static STANDARD_STRIPE_WIDTH_PX: number;
    public static STANDARD_COLOR: number;
    public static STANDARD_GAP_WIDTH_PX: number;
    public constructor(param0: number);
    public constructor(param0: Parcel);
    public constructor(param0: number, param1: number, param2: number);
    public constructor();
    public getStripeWidth(): number;
    public getSpanTypeId(): number;
    public getGapWidth(): number;
    public drawLeadingMargin(param0: Canvas, param1: Paint, param2: number, param3: number, param4: number, param5: number, param6: number, param7: CharSequence, param8: number, param9: number, param10: boolean, param11: Layout): void;
    public getColor(): number;
    public getLeadingMargin(param0: boolean): number;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
