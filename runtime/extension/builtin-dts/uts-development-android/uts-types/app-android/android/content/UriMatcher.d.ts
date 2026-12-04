import Uri from '../../android/net/Uri';
import Class from '../../java/lang/Class';
export default class UriMatcher {
    public static class: Class<UriMatcher>;
    public static NO_MATCH: number;
    public constructor(param0: number);
    public addURI(param0: string, param1: string, param2: number): void;
    public match(param0: Uri): number;
}
