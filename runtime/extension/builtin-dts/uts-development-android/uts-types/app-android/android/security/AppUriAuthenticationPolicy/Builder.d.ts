import Uri from '../../../android/net/Uri';
import AppUriAuthenticationPolicy from '../../../android/security/AppUriAuthenticationPolicy';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public build(): AppUriAuthenticationPolicy;
    public addAppAndUriMapping(param0: string, param1: Uri, param2: string): Builder;
}
