import Class from '../../../../../java/lang/Class';
import Geometry from '../../../../../com/alibaba/fastjson/support/geo/Geometry';
export default class MultiPoint extends Geometry {
    public static class: Class<MultiPoint>;
    public constructor();
    public getCoordinates(): number[][];
    public setCoordinates(param0: number[][]): void;
}
