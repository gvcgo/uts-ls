import List from '../../../java/util/List';
import Bundle from '../../../android/os/Bundle';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SaveRequest implements Parcelable {
    public static class: Class<SaveRequest>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getFillContexts(): List<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getClientState(): Bundle;
    public getDatasetIds(): List<any>;
    public describeContents(): number;
}
