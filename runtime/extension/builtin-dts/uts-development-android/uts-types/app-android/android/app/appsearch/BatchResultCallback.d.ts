import Throwable from '../../../java/lang/Throwable';
import AppSearchBatchResult from '../../../android/app/appsearch/AppSearchBatchResult';
import Class from '../../../java/lang/Class';
export default interface BatchResultCallback<e, e> {
    onSystemError(param0: Throwable): void;
    onResult(param0: AppSearchBatchResult<any, any>): void;
}
