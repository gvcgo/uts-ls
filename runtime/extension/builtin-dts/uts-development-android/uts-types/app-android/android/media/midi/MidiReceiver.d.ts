import Class from '../../../java/lang/Class';
export default class MidiReceiver {
    public static class: Class<MidiReceiver>;
    public constructor(param0: number);
    public constructor();
    public getMaxMessageSize(): number;
    public onSend(param0: number[], param1: number, param2: number, param3: number): void;
    public flush(): void;
    public send(param0: number[], param1: number, param2: number, param3: number): void;
    public send(param0: number[], param1: number, param2: number): void;
    public onFlush(): void;
}
