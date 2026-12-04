import Cookie from '../../../../dc/squareup/okhttp3/Cookie';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public expiresAt: number;
    public persistent: boolean;
    public name: string;
    public hostOnly: boolean;
    public httpOnly: boolean;
    public path: string;
    public secure: boolean;
    public value: string;
    public domain: string;
    public constructor();
    public value(param0: string): Builder;
    public path(param0: string): Builder;
    public domain(param0: string): Builder;
    public hostOnlyDomain(param0: string): Builder;
    public secure(): Builder;
    public httpOnly(): Builder;
    public expiresAt(param0: number): Builder;
    public name(param0: string): Builder;
    public build(): Cookie;
}
