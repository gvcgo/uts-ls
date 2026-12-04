import Type from '../../../../com/alibaba/fastjson/asm/Type';
import MethodCollector from '../../../../com/alibaba/fastjson/asm/MethodCollector';
import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
export default class TypeCollector {
    public static class: Class<TypeCollector>;
    protected jsonType: boolean;
    protected collector: MethodCollector;
    public constructor(param0: string, param1: Class<any>[]);
    protected visitMethod(param0: number, param1: string, param2: string): MethodCollector;
    public getParameterNamesForMethod(): string[];
    public matched(): boolean;
    public visitAnnotation(param0: string): void;
    public hasJsonType(): boolean;
}
