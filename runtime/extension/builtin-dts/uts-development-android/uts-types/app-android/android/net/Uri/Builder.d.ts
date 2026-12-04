import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public authority(param0: string): Builder;
    public toString(): string;
    public appendQueryParameter(param0: string, param1: string): Builder;
    public clearQuery(): Builder;
    public opaquePart(param0: string): Builder;
    public encodedFragment(param0: string): Builder;
    public encodedQuery(param0: string): Builder;
    public fragment(param0: string): Builder;
    public encodedPath(param0: string): Builder;
    public scheme(param0: string): Builder;
    public query(param0: string): Builder;
    public encodedOpaquePart(param0: string): Builder;
    public encodedAuthority(param0: string): Builder;
    public appendPath(param0: string): Builder;
    public build(): Uri;
    public appendEncodedPath(param0: string): Builder;
    public path(param0: string): Builder;
}
