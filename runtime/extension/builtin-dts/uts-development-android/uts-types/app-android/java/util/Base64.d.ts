import Decoder from '../../java/util/Base64/Decoder';
import Encoder from '../../java/util/Base64/Encoder';
import Class from '../../java/lang/Class';
export default class Base64 {
    public static class: Class<Base64>;
    static Encoder: typeof Encoder;
    static Decoder: typeof Decoder;
    public static getUrlEncoder(): Encoder;
    public static getMimeDecoder(): Decoder;
    public static getEncoder(): Encoder;
    public static getMimeEncoder(param0: number, param1: number[]): Encoder;
    public static getMimeEncoder(): Encoder;
    public static getUrlDecoder(): Decoder;
    public static getDecoder(): Decoder;
}
