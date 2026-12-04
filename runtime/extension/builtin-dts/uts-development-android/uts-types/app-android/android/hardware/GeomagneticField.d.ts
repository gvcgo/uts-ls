import Class from '../../java/lang/Class';
export default class GeomagneticField {
    public static class: Class<GeomagneticField>;
    public constructor(param0: number, param1: number, param2: number, param3: number);
    public getY(): number;
    public getHorizontalStrength(): number;
    public getFieldStrength(): number;
    public getZ(): number;
    public getX(): number;
    public getDeclination(): number;
    public getInclination(): number;
}
