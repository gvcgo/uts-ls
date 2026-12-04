import ThreadLocal from '../../../../java/lang/ThreadLocal';
import Class from '../../../../java/lang/Class';
import CharsetDecoder from '../../../../java/nio/charset/CharsetDecoder';
export default class ThreadLocalCache {
    public static class: Class<ThreadLocalCache>;
    public static $assertionsDisabled: boolean;
    public static CHARS_CACH_INIT_SIZE_EXP: number;
    public static CHARS_CACH_MAX_SIZE: number;
    public static CHARS_CACH_MAX_SIZE_EXP: number;
    public static CHARS_CACH_INIT_SIZE: number;
    public static BYTES_CACH_INIT_SIZE_EXP: number;
    public static BYTES_CACH_INIT_SIZE: number;
    public static BYTES_CACH_MAX_SIZE_EXP: number;
    public static BYTES_CACH_MAX_SIZE: number;
    public constructor();
    public static clearBytes(): void;
    public static getBytes(param0: number): number[];
    public static getUTF8Decoder(): CharsetDecoder;
    public static clearChars(): void;
    public static getChars(param0: number): string[];
}
