import Bundle from '../../android/os/Bundle';
import Parcelable from '../../android/os/Parcelable';
import CharSequence from '../../java/lang/CharSequence';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import List from '../../java/util/List';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class RoutingSessionInfo implements Parcelable {
    public static class: Class<RoutingSessionInfo>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getId(): string;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getControlHints(): Bundle;
    public getSelectableRoutes(): List<any>;
    public getVolumeMax(): number;
    public getVolume(): number;
    public getDeselectableRoutes(): List<any>;
    public getVolumeHandling(): number;
    public describeContents(): number;
    public getClientPackageName(): string;
    public getSelectedRoutes(): List<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getName(): CharSequence;
    public getTransferableRoutes(): List<any>;
    public hashCode(): number;
}
