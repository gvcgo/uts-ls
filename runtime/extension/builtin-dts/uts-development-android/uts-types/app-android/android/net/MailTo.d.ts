import Map from '../../java/util/Map';
import Class from '../../java/lang/Class';
export default class MailTo {
    public static class: Class<MailTo>;
    public static MAILTO_SCHEME: string;
    public getTo(): string;
    public toString(): string;
    public getSubject(): string;
    public getBody(): string;
    public getCc(): string;
    public getHeaders(): Map<any, any>;
    public static parse(param0: string): MailTo;
    public static isMailTo(param0: string): boolean;
}
