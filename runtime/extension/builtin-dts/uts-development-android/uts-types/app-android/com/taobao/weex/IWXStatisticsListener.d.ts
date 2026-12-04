import Class from '../../../java/lang/Class';
export default interface IWXStatisticsListener {
    onHeadersReceived(): void;
    onFirstScreen(): void;
    onHttpFinish(): void;
    onException(param0: string, param1: string, param2: string): void;
    onFirstView(): void;
    onSDKEngineInitialize(): void;
    onJsFrameworkStart(): void;
    onHttpStart(): void;
    onJsFrameworkReady(): void;
}
