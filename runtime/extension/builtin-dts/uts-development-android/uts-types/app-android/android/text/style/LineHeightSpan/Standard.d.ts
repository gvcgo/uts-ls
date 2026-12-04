import CharSequence from '../../../../java/lang/CharSequence';
import LineHeightSpan from '../../../../android/text/style/LineHeightSpan';
import Class from '../../../../java/lang/Class';
import FontMetricsInt from '../../../../android/graphics/Paint/FontMetricsInt';
import Parcel from '../../../../android/os/Parcel';
import ParcelableSpan from '../../../../android/text/ParcelableSpan';
export default class Standard implements LineHeightSpan, ParcelableSpan {
    public static class: Class<Standard>;
    public constructor(param0: number);
    public constructor(param0: Parcel);
    public getSpanTypeId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public chooseHeight(param0: CharSequence, param1: number, param2: number, param3: number, param4: number, param5: FontMetricsInt): void;
    public getHeight(): number;
    public describeContents(): number;
}
