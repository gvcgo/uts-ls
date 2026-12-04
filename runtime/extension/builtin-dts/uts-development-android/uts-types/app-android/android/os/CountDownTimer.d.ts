import Class from '../../java/lang/Class';
export default class CountDownTimer {
    public static class: Class<CountDownTimer>;
    public constructor(param0: number, param1: number);
    public start(): CountDownTimer;
    public onTick(param0: number): void;
    public onFinish(): void;
    public cancel(): void;
}
