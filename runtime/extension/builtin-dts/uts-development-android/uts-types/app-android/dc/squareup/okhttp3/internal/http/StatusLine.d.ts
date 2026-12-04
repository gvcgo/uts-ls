import Response from '../../../../../dc/squareup/okhttp3/Response';
import Class from '../../../../../java/lang/Class';
import { Protocol } from '../../../../../dc/squareup/okhttp3/Protocol';
export default class StatusLine {
    public static class: Class<StatusLine>;
    public message: string;
    public protocol: Protocol;
    public code: number;
    public static HTTP_CONTINUE: number;
    public static HTTP_TEMP_REDIRECT: number;
    public static HTTP_PERM_REDIRECT: number;
    public constructor(param0: Protocol, param1: number, param2: string);
    public toString(): string;
    public static parse(param0: string): StatusLine;
    public static get(param0: Response): StatusLine;
}
