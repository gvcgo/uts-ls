import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Buffer {
    public static class: Class<Buffer>;
    public constructor();
    public isReadOnly(): boolean;
    public capacity(): number;
    public remaining(): number;
    public hasArray(): boolean;
    public arrayOffset(): number;
    public limit(param0: number): Buffer;
    public array(): Object;
    public position(): number;
    public limit(): number;
    public isDirect(): boolean;
    public reset(): Buffer;
    public mark(): Buffer;
    public clear(): Buffer;
    public flip(): Buffer;
    public position(param0: number): Buffer;
    public hasRemaining(): boolean;
    public rewind(): Buffer;
}
