import Map from '../../java/util/Map';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface Struct {
    getSQLTypeName(): string;
    getAttributes(param0: Map<any, any>): Object[];
    getAttributes(): Object[];
}
