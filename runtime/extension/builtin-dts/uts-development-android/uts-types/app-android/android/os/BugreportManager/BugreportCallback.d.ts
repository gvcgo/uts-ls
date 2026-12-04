import Class from '../../../java/lang/Class';
export default class BugreportCallback {
    public static class: Class<BugreportCallback>;
    public static BUGREPORT_ERROR_INVALID_INPUT: number;
    public static BUGREPORT_ERROR_ANOTHER_REPORT_IN_PROGRESS: number;
    public static BUGREPORT_ERROR_USER_CONSENT_TIMED_OUT: number;
    public static BUGREPORT_ERROR_USER_DENIED_CONSENT: number;
    public static BUGREPORT_ERROR_RUNTIME: number;
    public constructor();
    public onProgress(param0: number): void;
    public onEarlyReportFinished(): void;
    public onError(param0: number): void;
    public onFinished(): void;
}
