import Class from '../../../java/lang/Class';
import GnssStatus from '../../../android/location/GnssStatus';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public build(): GnssStatus;
    public clearSatellites(): Builder;
    public addSatellite(param0: number, param1: number, param2: number, param3: number, param4: number, param5: boolean, param6: boolean, param7: boolean, param8: boolean, param9: number, param10: boolean, param11: number): Builder;
}
