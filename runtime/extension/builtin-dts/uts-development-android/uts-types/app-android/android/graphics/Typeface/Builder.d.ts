import Typeface from '../../../android/graphics/Typeface';
import FontVariationAxis from '../../../android/graphics/fonts/FontVariationAxis';
import File from '../../../java/io/File';
import AssetManager from '../../../android/content/res/AssetManager';
import FileDescriptor from '../../../java/io/FileDescriptor';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: FileDescriptor);
    public constructor(param0: File);
    public constructor(param0: string);
    public constructor(param0: AssetManager, param1: string);
    public setFallback(param0: string): Builder;
    public setFontVariationSettings(param0: string): Builder;
    public setFontVariationSettings(param0: FontVariationAxis[]): Builder;
    public setItalic(param0: boolean): Builder;
    public setWeight(param0: number): Builder;
    public setTtcIndex(param0: number): Builder;
    public build(): Typeface;
}
