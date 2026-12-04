import HttpUrl from '../../../dc/squareup/okhttp3/HttpUrl';
import Builder from '../../../dc/squareup/okhttp3/Cookie/Builder';
import List from '../../../java/util/List';
import Headers from '../../../dc/squareup/okhttp3/Headers';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Pattern from '../../../java/util/regex/Pattern';
export default class Cookie {
    public static class: Class<Cookie>;
    static Builder: typeof Builder;
    public constructor(param0: Builder);
    public toString(): string;
    public path(): string;
    public matches(param0: HttpUrl): boolean;
    public toString(param0: boolean): string;
    public secure(): boolean;
    public hashCode(): number;
    public equals(param0: Object): boolean;
    public name(): string;
    public value(): string;
    public expiresAt(): number;
    public hostOnly(): boolean;
    public httpOnly(): boolean;
    public domain(): string;
    public persistent(): boolean;
    public static parse(param0: HttpUrl, param1: string): Cookie;
    public static parse(param0: number, param1: HttpUrl, param2: string): Cookie;
    public static parseAll(param0: HttpUrl, param1: Headers): List<any>;
}
