import Class from '../../../java/lang/Class';
export default class Callback {
    public static class: Class<Callback>;
    public constructor();
    public onStarted(): void;
    public onDataReceived(): void;
    public onStopped(): void;
    public onError(param0: number): void;
}
