import Throwable from '../../java/lang/Throwable';
import SQLException from '../../java/sql/SQLException';
import Map from '../../java/util/Map';
import Class from '../../java/lang/Class';
export default class SQLClientInfoException extends SQLException {
    public static class: Class<SQLClientInfoException>;
    public constructor();
    public constructor(param0: string, param1: string, param2: Map<any, any>);
    public constructor(param0: string, param1: string, param2: number, param3: Map<any, any>);
    public constructor(param0: string, param1: Map<any, any>);
    public constructor(param0: string, param1: string, param2: number, param3: Map<any, any>, param4: Throwable);
    public constructor(param0: Map<any, any>);
    public constructor(param0: Map<any, any>, param1: Throwable);
    public constructor(param0: string, param1: string, param2: Map<any, any>, param3: Throwable);
    public constructor(param0: string, param1: Map<any, any>, param2: Throwable);
    public getFailedProperties(): Map<any, any>;
}
