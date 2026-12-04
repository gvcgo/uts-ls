import Builder from '../../../android/app/appsearch/AppSearchBatchResult/Builder';
import Map from '../../../java/util/Map';
import Class from '../../../java/lang/Class';
export default class AppSearchBatchResult<e, e> {
    public static class: Class<AppSearchBatchResult<any, any>>;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public getSuccesses(): Map<any, any>;
    public getAll(): Map<any, any>;
    public getFailures(): Map<any, any>;
    public isSuccess(): boolean;
}
