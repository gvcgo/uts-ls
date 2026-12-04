import ResultSet from '../../java/sql/ResultSet';
import Map from '../../java/util/Map';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface Array {
    getResultSet(param0: Map<any, any>): ResultSet;
    getResultSet(param0: number, param1: number): ResultSet;
    getBaseTypeName(): string;
    free(): void;
    getResultSet(param0: number, param1: number, param2: Map<any, any>): ResultSet;
    getBaseType(): number;
    getArray(): Object;
    getArray(param0: Map<any, any>): Object;
    getArray(param0: number, param1: number): Object;
    getArray(param0: number, param1: number, param2: Map<any, any>): Object;
    getResultSet(): ResultSet;
}
