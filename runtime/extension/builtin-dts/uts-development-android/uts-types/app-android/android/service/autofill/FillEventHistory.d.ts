import List from '../../../java/util/List';
import Bundle from '../../../android/os/Bundle';
import Parcelable from '../../../android/os/Parcelable';
import Event from '../../../android/service/autofill/FillEventHistory/Event';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class FillEventHistory implements Parcelable {
    public static class: Class<FillEventHistory>;
    public static CREATOR: Creator<any>;
    static Event: typeof Event;
    public constructor();
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getClientState(): Bundle;
    public describeContents(): number;
    public getEvents(): List<any>;
}
