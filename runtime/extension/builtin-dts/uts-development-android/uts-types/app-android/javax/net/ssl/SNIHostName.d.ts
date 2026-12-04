import SNIServerName from '../../../javax/net/ssl/SNIServerName';
import SNIMatcher from '../../../javax/net/ssl/SNIMatcher';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class SNIHostName extends SNIServerName {
    public static class: Class<SNIHostName>;
    public constructor(param0: number[]);
    public constructor(param0: string);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getAsciiName(): string;
    public hashCode(): number;
    public static createSNIMatcher(param0: string): SNIMatcher;
}
