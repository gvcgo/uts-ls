import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Rfc822Token {
    public static class: Class<Rfc822Token>;
    public constructor(param0: string, param1: string, param2: string);
    public toString(): string;
    public equals(param0: Object): boolean;
    public setAddress(param0: string): void;
    public getName(): string;
    public getComment(): string;
    public setComment(param0: string): void;
    public getAddress(): string;
    public setName(param0: string): void;
    public hashCode(): number;
    public static quoteComment(param0: string): string;
    public static quoteName(param0: string): string;
    public static quoteNameIfNecessary(param0: string): string;
}
