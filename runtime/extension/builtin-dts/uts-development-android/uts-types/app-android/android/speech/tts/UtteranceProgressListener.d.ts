import Class from '../../../java/lang/Class';
export default class UtteranceProgressListener {
    public static class: Class<UtteranceProgressListener>;
    public constructor();
    public onStart(param0: string): void;
    public onError(param0: string, param1: number): void;
    public onStop(param0: string, param1: boolean): void;
    public onDone(param0: string): void;
    public onError(param0: string): void;
    public onBeginSynthesis(param0: string, param1: number, param2: number, param3: number): void;
    public onRangeStart(param0: string, param1: number, param2: number, param3: number): void;
    public onAudioAvailable(param0: string, param1: number[]): void;
}
