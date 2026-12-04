import Context from '../../android/content/Context';
import Class from '../../java/lang/Class';
export default class WebViewDatabase {
    public static class: Class<WebViewDatabase>;
    public constructor();
    public hasUsernamePassword(): boolean;
    public hasFormData(): boolean;
    public clearUsernamePassword(): void;
    public hasHttpAuthUsernamePassword(): boolean;
    public setHttpAuthUsernamePassword(param0: string, param1: string, param2: string, param3: string): void;
    public clearHttpAuthUsernamePassword(): void;
    public getHttpAuthUsernamePassword(param0: string, param1: string): string[];
    public clearFormData(): void;
    public static getInstance(param0: Context): WebViewDatabase;
}
