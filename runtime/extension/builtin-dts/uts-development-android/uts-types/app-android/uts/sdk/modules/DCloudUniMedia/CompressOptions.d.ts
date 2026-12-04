import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class CompressOptions {
    public static class: Class<CompressOptions>;
    public constructor();
    public getQuality(): Number;
    public setDst(param0: string): void;
    public getHeight(): Number;
    public isZoom(): boolean;
    public setWidth(param0: Number): void;
    public setQuality(param0: Number): void;
    public setRotate(param0: Number): void;
    public setZoom(param0: boolean): void;
    public setFormat(param0: string): void;
    public setSrc(param0: string): void;
    public setHeight(param0: Number): void;
    public getDst(): string;
    public getRotate(): Number;
    public getSrc(): string;
    public getFormat(): string;
    public getWidth(): Number;
}
