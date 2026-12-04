import Class from '../../java/lang/Class';
import IOException from '../../java/io/IOException';
export default class HttpRetryException extends IOException {
    public static class: Class<HttpRetryException>;
    public constructor(param0: string, param1: number);
    public constructor(param0: string, param1: number, param2: string);
    public responseCode(): number;
    public getLocation(): string;
    public getReason(): string;
}
