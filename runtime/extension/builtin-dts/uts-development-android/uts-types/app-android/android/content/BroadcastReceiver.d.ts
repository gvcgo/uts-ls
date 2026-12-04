import Context from '../../android/content/Context';
import Bundle from '../../android/os/Bundle';
import PendingResult from '../../android/content/BroadcastReceiver/PendingResult';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default class BroadcastReceiver {
    public static class: Class<BroadcastReceiver>;
    static PendingResult: typeof PendingResult;
    public constructor();
    public isInitialStickyBroadcast(): boolean;
    public isOrderedBroadcast(): boolean;
    public goAsync(): PendingResult;
    public getAbortBroadcast(): boolean;
    public clearAbortBroadcast(): void;
    public peekService(param0: Context, param1: Intent): IBinder;
    public setResultCode(param0: number): void;
    public setResultExtras(param0: Bundle): void;
    public getResultCode(): number;
    public onReceive(param0: Context, param1: Intent): void;
    public setResultData(param0: string): void;
    public getResultData(): string;
    public getResultExtras(param0: boolean): Bundle;
    public setOrderedHint(param0: boolean): void;
    public setResult(param0: number, param1: string, param2: Bundle): void;
    public abortBroadcast(): void;
    public setDebugUnregister(param0: boolean): void;
    public getDebugUnregister(): boolean;
}
