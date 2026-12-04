import RemoteViews from '../../../android/widget/RemoteViews';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Builder from '../../../android/widget/RemoteViews/RemoteCollectionItems/Builder';
import Parcel from '../../../android/os/Parcel';
export default class RemoteCollectionItems implements Parcelable {
    public static class: Class<RemoteCollectionItems>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public writeToParcel(param0: Parcel, param1: number): void;
    public getItemId(param0: number): number;
    public getViewTypeCount(): number;
    public getItemCount(): number;
    public getItemView(param0: number): RemoteViews;
    public describeContents(): number;
    public hasStableIds(): boolean;
}
