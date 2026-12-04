import Class from '../../../../java/lang/Class';
export default class SessionCallback {
    public static class: Class<SessionCallback>;
    public constructor();
    public onCreated(param0: number): void;
    public onFinished(param0: number, param1: boolean): void;
    public onBadgingChanged(param0: number): void;
    public onProgressChanged(param0: number, param1: number): void;
    public onActiveChanged(param0: number, param1: boolean): void;
}
