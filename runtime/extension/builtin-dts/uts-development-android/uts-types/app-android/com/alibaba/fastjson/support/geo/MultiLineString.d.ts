import Class from '../../../../../java/lang/Class';
import Geometry from '../../../../../com/alibaba/fastjson/support/geo/Geometry';
export default class MultiLineString extends Geometry {
    public static class: Class<MultiLineString>;
    public constructor();
    public setCoordinates(param0: number[][][]): void;
    public getCoordinates(): number[][][];
}
