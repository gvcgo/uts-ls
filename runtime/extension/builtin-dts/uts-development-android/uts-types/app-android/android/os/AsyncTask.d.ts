import { TimeUnit } from '../../java/util/concurrent/TimeUnit';
import Executor from '../../java/util/concurrent/Executor';
import { Status } from '../../android/os/AsyncTask/Status';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Runnable from '../../java/lang/Runnable';
export default class AsyncTask<s, s, t> {
    public static class: Class<AsyncTask<any, any, any>>;
    public static SERIAL_EXECUTOR: Executor;
    public static THREAD_POOL_EXECUTOR: Executor;
    static Status: typeof Status;
    public constructor();
    protected onPreExecute(): void;
    protected publishProgress(param0: Object[]): void;
    public isCancelled(): boolean;
    protected doInBackground(param0: Object[]): Object;
    public getStatus(): Status;
    public get(): Object;
    protected onCancelled(param0: Object): void;
    public get(param0: number, param1: TimeUnit): Object;
    public executeOnExecutor(param0: Executor, param1: Object[]): AsyncTask<any, any, any>;
    public cancel(param0: boolean): boolean;
    protected onPostExecute(param0: Object): void;
    public execute(param0: Object[]): AsyncTask<any, any, any>;
    protected onProgressUpdate(param0: Object[]): void;
    protected onCancelled(): void;
    public static execute(param0: Runnable): void;
}
