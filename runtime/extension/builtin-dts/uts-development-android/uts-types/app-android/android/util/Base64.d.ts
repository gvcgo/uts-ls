import Class from '../../java/lang/Class';
export default class Base64 {
    public static class: Class<Base64>;
    public static NO_PADDING: number;
    public static DEFAULT: number;
    public static NO_CLOSE: number;
    public static URL_SAFE: number;
    public static NO_WRAP: number;
    public static CRLF: number;
    public static encodeToString(param0: number[], param1: number): string;
    public static encode(param0: number[], param1: number): number[];
    public static decode(param0: number[], param1: number): number[];
    public static decode(param0: number[], param1: number, param2: number, param3: number): number[];
    public static decode(param0: string, param1: number): number[];
    public static encodeToString(param0: number[], param1: number, param2: number, param3: number): string;
    public static encode(param0: number[], param1: number, param2: number, param3: number): number[];
}
