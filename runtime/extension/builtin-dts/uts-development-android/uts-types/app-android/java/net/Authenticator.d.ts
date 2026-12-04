import InetAddress from '../../java/net/InetAddress';
import PasswordAuthentication from '../../java/net/PasswordAuthentication';
import URL from '../../java/net/URL';
import Class from '../../java/lang/Class';
import { RequestorType } from '../../java/net/Authenticator/RequestorType';
export default class Authenticator {
    public static class: Class<Authenticator>;
    static RequestorType: typeof RequestorType;
    public constructor();
    protected getRequestingScheme(): string;
    protected getRequestingHost(): string;
    protected getRequestingPrompt(): string;
    protected getPasswordAuthentication(): PasswordAuthentication;
    protected getRequestorType(): RequestorType;
    protected getRequestingSite(): InetAddress;
    protected getRequestingPort(): number;
    protected getRequestingProtocol(): string;
    protected getRequestingURL(): URL;
    public static setDefault(param0: Authenticator): void;
    public static requestPasswordAuthentication(param0: string, param1: InetAddress, param2: number, param3: string, param4: string, param5: string, param6: URL, param7: RequestorType): PasswordAuthentication;
    public static requestPasswordAuthentication(param0: string, param1: InetAddress, param2: number, param3: string, param4: string, param5: string): PasswordAuthentication;
    public static requestPasswordAuthentication(param0: InetAddress, param1: number, param2: string, param3: string, param4: string): PasswordAuthentication;
}
