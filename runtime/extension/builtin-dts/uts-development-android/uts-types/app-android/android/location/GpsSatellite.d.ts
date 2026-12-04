import Class from '../../java/lang/Class';
export default class GpsSatellite {
    public static class: Class<GpsSatellite>;
    public constructor();
    public getPrn(): number;
    public getSnr(): number;
    public getElevation(): number;
    public getAzimuth(): number;
    public hasEphemeris(): boolean;
    public hasAlmanac(): boolean;
    public usedInFix(): boolean;
}
