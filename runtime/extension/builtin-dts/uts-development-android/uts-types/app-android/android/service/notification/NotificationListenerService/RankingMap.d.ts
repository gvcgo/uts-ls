import Parcelable from '../../../../android/os/Parcelable';
import Ranking from '../../../../android/service/notification/NotificationListenerService/Ranking';
import Object from '../../../../java/lang/Object';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class RankingMap implements Parcelable {
    public static class: Class<RankingMap>;
    public static CREATOR: Creator<any>;
    public constructor();
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getOrderedKeys(): string[];
    public getRanking(param0: string, param1: Ranking): boolean;
    public describeContents(): number;
}
