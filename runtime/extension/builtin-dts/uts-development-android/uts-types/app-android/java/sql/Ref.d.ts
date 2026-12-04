import Map from '../../java/util/Map';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface Ref {
    setObject(param0: Object): void;
    getBaseTypeName(): string;
    getObject(): Object;
    getObject(param0: Map<any, any>): Object;
}
