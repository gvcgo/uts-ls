import Session from '../../../android/se/omapi/Session';
import Class from '../../../java/lang/Class';
import SEService from '../../../android/se/omapi/SEService';
export default class Reader {
    public static class: Class<Reader>;
    public constructor();
    public getSEService(): SEService;
    public closeSessions(): void;
    public getName(): string;
    public openSession(): Session;
    public isSecureElementPresent(): boolean;
}
