import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class StackTraceElement implements Serializable {
    public static class: Class<StackTraceElement>;
    public constructor(param0: string, param1: string, param2: string, param3: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public isNativeMethod(): boolean;
    public getMethodName(): string;
    public getLineNumber(): number;
    public getClassName(): string;
    public getFileName(): string;
    public hashCode(): number;
}
