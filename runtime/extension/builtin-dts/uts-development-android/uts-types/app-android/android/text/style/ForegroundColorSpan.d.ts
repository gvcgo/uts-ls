import UpdateAppearance from '../../../android/text/style/UpdateAppearance';
import TextPaint from '../../../android/text/TextPaint';
import CharacterStyle from '../../../android/text/style/CharacterStyle';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import ParcelableSpan from '../../../android/text/ParcelableSpan';
export default class ForegroundColorSpan extends CharacterStyle implements UpdateAppearance, ParcelableSpan {
    public static class: Class<ForegroundColorSpan>;
    public constructor(param0: number);
    public constructor(param0: Parcel);
    public updateDrawState(param0: TextPaint): void;
    public getSpanTypeId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getForegroundColor(): number;
    public describeContents(): number;
}
