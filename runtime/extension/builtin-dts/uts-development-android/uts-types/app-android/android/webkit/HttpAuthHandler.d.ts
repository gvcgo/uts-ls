import Handler from '../../android/os/Handler';
import Class from '../../java/lang/Class';
export default class HttpAuthHandler extends Handler {
    public static class: Class<HttpAuthHandler>;
    public constructor();
    public useHttpAuthUsernamePassword(): boolean;
    public cancel(): void;
    public proceed(param0: string, param1: string): void;
}
