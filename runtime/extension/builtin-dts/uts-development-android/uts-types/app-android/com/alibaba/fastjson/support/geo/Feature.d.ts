import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
import Geometry from '../../../../../com/alibaba/fastjson/support/geo/Geometry';
export default class Feature extends Geometry {
    public static class: Class<Feature>;
    public constructor();
    public getId(): string;
    public getProperties(): Map<any, any>;
    public setProperties(param0: Map<any, any>): void;
    public getGeometry(): Geometry;
    public setGeometry(param0: Geometry): void;
    public setId(param0: string): void;
}
