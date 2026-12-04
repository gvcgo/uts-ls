import Listener from '../../android/location/GnssAntennaInfo/Listener';
import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import PhaseCenterOffset from '../../android/location/GnssAntennaInfo/PhaseCenterOffset';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import SphericalCorrections from '../../android/location/GnssAntennaInfo/SphericalCorrections';
export default class GnssAntennaInfo implements Parcelable {
    public static class: Class<GnssAntennaInfo>;
    public static CREATOR: Creator<any>;
    static Listener: typeof Listener;
    static PhaseCenterOffset: typeof PhaseCenterOffset;
    static SphericalCorrections: typeof SphericalCorrections;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getPhaseCenterOffset(): PhaseCenterOffset;
    public getPhaseCenterVariationCorrections(): SphericalCorrections;
    public getSignalGainCorrections(): SphericalCorrections;
    public describeContents(): number;
    public getCarrierFrequencyMHz(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}
