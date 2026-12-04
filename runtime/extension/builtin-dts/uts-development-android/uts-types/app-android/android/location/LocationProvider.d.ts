import Criteria from '../../android/location/Criteria';
import Class from '../../java/lang/Class';
export default class LocationProvider {
    public static class: Class<LocationProvider>;
    public static TEMPORARILY_UNAVAILABLE: number;
    public static AVAILABLE: number;
    public static OUT_OF_SERVICE: number;
    public constructor();
    public meetsCriteria(param0: Criteria): boolean;
    public supportsBearing(): boolean;
    public getName(): string;
    public requiresSatellite(): boolean;
    public requiresCell(): boolean;
    public supportsAltitude(): boolean;
    public supportsSpeed(): boolean;
    public requiresNetwork(): boolean;
    public hasMonetaryCost(): boolean;
    public getPowerRequirement(): number;
    public getAccuracy(): number;
}
