import Bundle from '../../../android/os/Bundle';
import Loader from '../../../android/content/Loader';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface LoaderCallbacks<D> {
    onCreateLoader(param0: number, param1: Bundle): Loader<any>;
    onLoadFinished(param0: Loader<any>, param1: Object): void;
    onLoaderReset(param0: Loader<any>): void;
}
