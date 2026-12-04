import Reader from '../../../android/se/omapi/Reader';
import Class from '../../../java/lang/Class';
import Channel from '../../../android/se/omapi/Channel';
export default class Session {
    public static class: Class<Session>;
    public constructor();
    public openLogicalChannel(param0: number[], param1: number): Channel;
    public getReader(): Reader;
    public openBasicChannel(param0: number[], param1: number): Channel;
    public openLogicalChannel(param0: number[]): Channel;
    public close(): void;
    public openBasicChannel(param0: number[]): Channel;
    public isClosed(): boolean;
    public getATR(): number[];
    public closeChannels(): void;
}
