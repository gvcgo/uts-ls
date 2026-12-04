import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default interface SavedDatasetsInfoCallback {
    static ERROR_UNSUPPORTED: number;
    static ERROR_NEEDS_USER_ACTION: number;
    static ERROR_OTHER: number;
    onSuccess(param0: Set<any>): void;
    onError(param0: number): void;
}
