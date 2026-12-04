import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
import Parcel from '../../../android/os/Parcel';
import ParcelableSpan from '../../../android/text/ParcelableSpan';
export default class EasyEditSpan implements ParcelableSpan {
    public static class: Class<EasyEditSpan>;
    public static EXTRA_TEXT_CHANGED_TYPE: string;
    public static TEXT_DELETED: number;
    public static TEXT_MODIFIED: number;
    public constructor();
    public constructor(param0: PendingIntent);
    public constructor(param0: Parcel);
    public getSpanTypeId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
