import Bundle from '../../../android/os/Bundle';
import Class from '../../../java/lang/Class';
export default class PendingResult {
    public static class: Class<PendingResult>;
    public constructor();
    public setResultCode(param0: number): void;
    public setResultExtras(param0: Bundle): void;
    public getResultCode(): number;
    public setResultData(param0: string): void;
    public getResultData(): string;
    public getResultExtras(param0: boolean): Bundle;
    public setResult(param0: number, param1: string, param2: Bundle): void;
    public abortBroadcast(): void;
    public finish(): void;
    public getAbortBroadcast(): boolean;
    public clearAbortBroadcast(): void;
}
