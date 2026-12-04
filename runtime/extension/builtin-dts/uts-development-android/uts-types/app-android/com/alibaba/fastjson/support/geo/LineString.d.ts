import Class from '../../../../../java/lang/Class';
import Geometry from '../../../../../com/alibaba/fastjson/support/geo/Geometry';
export default class LineString extends Geometry {
    public static class: Class<LineString>;
    public constructor();
    public getCoordinates(): number[][];
    public setCoordinates(param0: number[][]): void;
}
