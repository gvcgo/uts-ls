import CharSequence from '../../../../java/lang/CharSequence';
import Canvas from '../../../../android/graphics/Canvas';
import Paint from '../../../../android/graphics/Paint';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
import LineBackgroundSpan from '../../../../android/text/style/LineBackgroundSpan';
import ParcelableSpan from '../../../../android/text/ParcelableSpan';
export default class Standard implements LineBackgroundSpan, ParcelableSpan {
    public static class: Class<Standard>;
    public constructor(param0: number);
    public constructor(param0: Parcel);
    public getSpanTypeId(): number;
    public drawBackground(param0: Canvas, param1: Paint, param2: number, param3: number, param4: number, param5: number, param6: number, param7: CharSequence, param8: number, param9: number, param10: number): void;
    public getColor(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
