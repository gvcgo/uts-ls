import Class from '../../java/lang/Class';
export default class ProxyFileDescriptorCallback {
    public static class: Class<ProxyFileDescriptorCallback>;
    public constructor();
    public onRelease(): void;
    public onGetSize(): number;
    public onWrite(param0: number, param1: number, param2: number[]): number;
    public onRead(param0: number, param1: number, param2: number[]): number;
    public onFsync(): void;
}
