import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
export default class ETC1Texture {
    public static class: Class<ETC1Texture>;
    public constructor(param0: number, param1: number, param2: ByteBuffer);
    public getWidth(): number;
    public getData(): ByteBuffer;
    public getHeight(): number;
}
