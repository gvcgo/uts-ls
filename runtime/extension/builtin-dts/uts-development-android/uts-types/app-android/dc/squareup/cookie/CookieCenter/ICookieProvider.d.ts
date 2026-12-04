import Class from '../../../../java/lang/Class';
export default interface ICookieProvider {
    addCookie(param0: string, param1: string): boolean;
    removeAllCookie(): boolean;
    getCookieByUrl(param0: string): string;
    removeSessionCookie(): boolean;
}
