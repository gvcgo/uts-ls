import Class from '../../../java/lang/Class';
export default class BufferInfo {
    public static class: Class<BufferInfo>;
    public size: number;
    public presentationTimeUs: number;
    public flags: number;
    public offset: number;
    public constructor();
    public set(param0: number, param1: number, param2: number, param3: number): void;
}
