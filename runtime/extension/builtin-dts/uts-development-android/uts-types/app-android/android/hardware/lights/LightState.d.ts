import Parcelable from '../../../android/os/Parcelable';
import Builder from '../../../android/hardware/lights/LightState/Builder';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class LightState implements Parcelable {
    public static class: Class<LightState>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public getColor(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getPlayerId(): number;
    public describeContents(): number;
}
