import GpsStatus from '../../../android/location/GpsStatus';
import Iterator from '../../../java/util/Iterator';
import GpsSatellite from '../../../android/location/GpsSatellite';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import GnssStatusCompat from '../../../androidx/core/location/GnssStatusCompat';
export default class GpsStatusWrapper extends GnssStatusCompat {
    public static class: Class<GpsStatusWrapper>;
    public constructor(param0: GpsStatus);
    public getSatelliteCount(): number;
    public getSvid(param0: number): number;
    public hasEphemerisData(param0: number): boolean;
    public hasCarrierFrequencyHz(param0: number): boolean;
    public getConstellationType(param0: number): number;
    public hasBasebandCn0DbHz(param0: number): boolean;
    public usedInFix(param0: number): boolean;
    public getElevationDegrees(param0: number): number;
    public hashCode(): number;
    public getCn0DbHz(param0: number): number;
    public equals(param0: Object): boolean;
    public getBasebandCn0DbHz(param0: number): number;
    public getAzimuthDegrees(param0: number): number;
    public getCarrierFrequencyHz(param0: number): number;
    public hasAlmanacData(param0: number): boolean;
}
