import Class from '../../../../java/lang/Class';
import DefaultJSONParser from '../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import ParserConfig from '../../../../com/alibaba/fastjson/parser/ParserConfig';
export default class DefaultExtJSONParser extends DefaultJSONParser {
    public static class: Class<DefaultExtJSONParser>;
    public constructor(param0: string, param1: ParserConfig);
    public constructor(param0: string[], param1: number, param2: ParserConfig, param3: number);
    public constructor(param0: string, param1: ParserConfig, param2: number);
    public constructor(param0: string);
}
