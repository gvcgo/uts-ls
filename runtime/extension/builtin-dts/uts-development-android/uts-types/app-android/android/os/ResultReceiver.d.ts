import Bundle from '../../android/os/Bundle';
import Parcelable from '../../android/os/Parcelable';
import Handler from '../../android/os/Handler';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class ResultReceiver implements Parcelable {
    public static class: Class<ResultReceiver>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Handler);
    protected onReceiveResult(param0: number, param1: Bundle): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public send(param0: number, param1: Bundle): void;
    public describeContents(): number;
}
