import IResultReceiver from '../../../../android/support/v4/os/IResultReceiver';
import Bundle from '../../../../android/os/Bundle';
import Parcelable from '../../../../android/os/Parcelable';
import Handler from '../../../../android/os/Handler';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class ResultReceiver implements Parcelable {
    public static class: Class<ResultReceiver>;
    public mHandler: Handler;
    public mLocal: boolean;
    public mReceiver: IResultReceiver;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcel);
    public constructor(param0: Handler);
    public send(param0: number, param1: Bundle): void;
    public describeContents(): number;
    protected onReceiveResult(param0: number, param1: Bundle): void;
    public writeToParcel(param0: Parcel, param1: number): void;
}
