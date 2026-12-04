import PrintWriter from '../../java/io/PrintWriter';
import Context from '../../android/content/Context';
import FileDescriptor from '../../java/io/FileDescriptor';
import Loader from '../../android/content/Loader';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class AsyncTaskLoader<D> extends Loader {
    public static class: Class<AsyncTaskLoader<any>>;
    public constructor(param0: Context);
    public isLoadInBackgroundCanceled(): boolean;
    public dump(param0: string, param1: FileDescriptor, param2: PrintWriter, param3: string[]): void;
    public cancelLoadInBackground(): void;
    public setUpdateThrottle(param0: number): void;
    protected onForceLoad(): void;
    protected onCancelLoad(): boolean;
    public loadInBackground(): Object;
    public onCanceled(param0: Object): void;
    protected onLoadInBackground(): Object;
}
