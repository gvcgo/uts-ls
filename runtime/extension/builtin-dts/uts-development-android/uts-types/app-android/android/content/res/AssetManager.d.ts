import AssetFileDescriptor from '../../../android/content/res/AssetFileDescriptor';
import XmlResourceParser from '../../../android/content/res/XmlResourceParser';
import Class from '../../../java/lang/Class';
import AutoCloseable from '../../../java/lang/AutoCloseable';
import InputStream from '../../../java/io/InputStream';
export default class AssetManager implements AutoCloseable {
    public static class: Class<AssetManager>;
    public static ACCESS_BUFFER: number;
    public static ACCESS_RANDOM: number;
    public static ACCESS_STREAMING: number;
    public static ACCESS_UNKNOWN: number;
    public constructor();
    public openXmlResourceParser(param0: string): XmlResourceParser;
    public openXmlResourceParser(param0: number, param1: string): XmlResourceParser;
    public getLocales(): string[];
    public close(): void;
    public open(param0: string, param1: number): InputStream;
    public list(param0: string): string[];
    public openNonAssetFd(param0: number, param1: string): AssetFileDescriptor;
    protected finalize(): void;
    public openFd(param0: string): AssetFileDescriptor;
    public openNonAssetFd(param0: string): AssetFileDescriptor;
    public open(param0: string): InputStream;
}
