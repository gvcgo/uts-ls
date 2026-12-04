import PrintWriter from '../../java/io/PrintWriter';
import Bundle from '../../android/os/Bundle';
import FileDescriptor from '../../java/io/FileDescriptor';
import LoaderCallbacks from '../../android/app/LoaderManager/LoaderCallbacks';
import Loader from '../../android/content/Loader';
import Class from '../../java/lang/Class';
export default class LoaderManager {
    public static class: Class<LoaderManager>;
    static LoaderCallbacks: typeof LoaderCallbacks;
    public constructor();
    public initLoader<D>(param0: number, param1: Bundle, param2: LoaderCallbacks<any>): Loader<any>;
    public dump(param0: string, param1: FileDescriptor, param2: PrintWriter, param3: string[]): void;
    public destroyLoader(param0: number): void;
    public getLoader<D>(param0: number): Loader<any>;
    public restartLoader<D>(param0: number, param1: Bundle, param2: LoaderCallbacks<any>): Loader<any>;
    public static enableDebugLogging(param0: boolean): void;
}
