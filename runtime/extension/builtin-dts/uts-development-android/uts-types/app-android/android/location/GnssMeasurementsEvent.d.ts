import GnssClock from '../../android/location/GnssClock';
import Parcelable from '../../android/os/Parcelable';
import Callback from '../../android/location/GnssMeasurementsEvent/Callback';
import Collection from '../../java/util/Collection';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class GnssMeasurementsEvent implements Parcelable {
    public static class: Class<GnssMeasurementsEvent>;
    public static CREATOR: Creator<any>;
    static Callback: typeof Callback;
    public constructor();
    public toString(): string;
    public getMeasurements(): Collection<any>;
    public getClock(): GnssClock;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
