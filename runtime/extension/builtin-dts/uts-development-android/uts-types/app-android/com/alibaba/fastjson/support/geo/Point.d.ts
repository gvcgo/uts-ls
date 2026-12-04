import Class from '../../../../../java/lang/Class';
import Geometry from '../../../../../com/alibaba/fastjson/support/geo/Geometry';
export default class Point extends Geometry {
    public static class: Class<Point>;
    public constructor();
    public setLongitude(param0: number): void;
    public getLongitude(): number;
    public setLatitude(param0: number): void;
    public getLatitude(): number;
    public setCoordinates(param0: number[]): void;
    public getCoordinates(): number[];
}
