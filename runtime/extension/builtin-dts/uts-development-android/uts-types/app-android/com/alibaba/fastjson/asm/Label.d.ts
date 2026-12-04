import ByteVector from '../../../../com/alibaba/fastjson/asm/ByteVector';
import Class from '../../../../java/lang/Class';
import MethodWriter from '../../../../com/alibaba/fastjson/asm/MethodWriter';
export default class Label {
    public static class: Class<Label>;
    public outputStackMax: number;
    public position: number;
    public inputStackTop: number;
    public next: Label;
    public status: number;
    public successor: Label;
    public static FORWARD_REFERENCE_TYPE_SHORT: number;
    public static FORWARD_REFERENCE_TYPE_MASK: number;
    public static FORWARD_REFERENCE_HANDLE_MASK: number;
    public static FORWARD_REFERENCE_TYPE_WIDE: number;
    public constructor();
    public put(param0: MethodWriter, param1: ByteVector, param2: number, param3: boolean): void;
    public resolve(param0: MethodWriter, param1: number, param2: number[]): void;
}
