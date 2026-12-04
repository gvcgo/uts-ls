import Class from '../../../../java/lang/Class';
import FontFamily from '../../../../android/graphics/fonts/FontFamily';
import Font from '../../../../android/graphics/fonts/Font';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Font);
    public addFont(param0: Font): Builder;
    public build(): FontFamily;
}
