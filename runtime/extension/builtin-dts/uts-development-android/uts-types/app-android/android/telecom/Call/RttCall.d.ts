import Class from '../../../java/lang/Class';
export default class RttCall {
    public static class: Class<RttCall>;
    public static RTT_MODE_VCO: number;
    public static RTT_MODE_FULL: number;
    public static RTT_MODE_HCO: number;
    public constructor();
    public write(param0: string): void;
    public setRttMode(param0: number): void;
    public readImmediately(): string;
    public read(): string;
    public getRttAudioMode(): number;
}
