import NmeaListener from '../../android/location/GpsStatus/NmeaListener';
import Listener from '../../android/location/GpsStatus/Listener';
import Class from '../../java/lang/Class';
import Iterable from '../../java/lang/Iterable';
import GnssStatus from '../../android/location/GnssStatus';
export default class GpsStatus {
    public static class: Class<GpsStatus>;
    public static GPS_EVENT_STARTED: number;
    public static GPS_EVENT_SATELLITE_STATUS: number;
    public static GPS_EVENT_STOPPED: number;
    public static GPS_EVENT_FIRST_FIX: number;
    static NmeaListener: typeof NmeaListener;
    static Listener: typeof Listener;
    public getSatellites(): Iterable<any>;
    public getMaxSatellites(): number;
    public getTimeToFirstFix(): number;
    public static create(param0: GnssStatus, param1: number): GpsStatus;
}
