import Uri from '../../../android/net/Uri';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class AuthorityEntry {
    public static class: Class<AuthorityEntry>;
    public constructor(param0: string, param1: string);
    public getPort(): number;
    public equals(param0: Object): boolean;
    public match(param0: Uri): number;
    public getHost(): string;
}
