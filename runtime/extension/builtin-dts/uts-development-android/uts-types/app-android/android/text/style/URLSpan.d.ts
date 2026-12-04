import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import ClickableSpan from '../../../android/text/style/ClickableSpan';
import Parcel from '../../../android/os/Parcel';
import ParcelableSpan from '../../../android/text/ParcelableSpan';
export default class URLSpan extends ClickableSpan implements ParcelableSpan {
    public static class: Class<URLSpan>;
    public constructor(param0: string);
    public constructor(param0: Parcel);
    public getSpanTypeId(): number;
    public getURL(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public onClick(param0: View): void;
    public describeContents(): number;
}
