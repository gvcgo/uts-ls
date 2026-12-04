import OutputStream from '../../java/io/OutputStream';
import Buffer from '../../java/nio/Buffer';
import Class from '../../java/lang/Class';
import ETC1Texture from '../../android/opengl/ETC1Util/ETC1Texture';
import InputStream from '../../java/io/InputStream';
export default class ETC1Util {
    public static class: Class<ETC1Util>;
    static ETC1Texture: typeof ETC1Texture;
    public constructor();
    public static loadTexture(param0: number, param1: number, param2: number, param3: number, param4: number, param5: ETC1Texture): void;
    public static isETC1Supported(): boolean;
    public static writeTexture(param0: ETC1Texture, param1: OutputStream): void;
    public static compressTexture(param0: Buffer, param1: number, param2: number, param3: number, param4: number): ETC1Texture;
    public static loadTexture(param0: number, param1: number, param2: number, param3: number, param4: number, param5: InputStream): void;
    public static createTexture(param0: InputStream): ETC1Texture;
}
