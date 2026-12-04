import Class from '../../../java/lang/Class';
import DisplayHash from '../../../android/view/displayhash/DisplayHash';
export default interface DisplayHashResultCallback {
    static DISPLAY_HASH_ERROR_MISSING_WINDOW: number;
    static DISPLAY_HASH_ERROR_NOT_VISIBLE_ON_SCREEN: number;
    static DISPLAY_HASH_ERROR_UNKNOWN: number;
    static DISPLAY_HASH_ERROR_INVALID_HASH_ALGORITHM: number;
    static DISPLAY_HASH_ERROR_INVALID_BOUNDS: number;
    static DISPLAY_HASH_ERROR_TOO_MANY_REQUESTS: number;
    onDisplayHashResult(param0: DisplayHash): void;
    onDisplayHashError(param0: number): void;
}
