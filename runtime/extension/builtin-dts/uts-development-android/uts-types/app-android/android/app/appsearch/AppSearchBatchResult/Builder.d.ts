import AppSearchResult from '../../../../android/app/appsearch/AppSearchResult';
import AppSearchBatchResult from '../../../../android/app/appsearch/AppSearchBatchResult';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class Builder<e, e> {
    public static class: Class<Builder<any, any>>;
    public constructor();
    public setFailure(param0: Object, param1: number, param2: string): Builder<any, any>;
    public setResult(param0: Object, param1: AppSearchResult<any>): Builder<any, any>;
    public build(): AppSearchBatchResult<any, any>;
    public setSuccess(param0: Object, param1: Object): Builder<any, any>;
}
