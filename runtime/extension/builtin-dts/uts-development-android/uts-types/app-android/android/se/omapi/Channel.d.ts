import Session from '../../../android/se/omapi/Session';
import Class from '../../../java/lang/Class';
import Channel from '../../../java/nio/channels/Channel';
export default class Channel implements Channel {
    public static class: Class<Channel>;
    public constructor();
    public isOpen(): boolean;
    public getSession(): Session;
    public getSelectResponse(): number[];
    public isBasicChannel(): boolean;
    public close(): void;
    public selectNext(): boolean;
    public transmit(param0: number[]): number[];
}
