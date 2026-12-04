import FastJsonConfig from '../../../../../com/alibaba/fastjson/support/config/FastJsonConfig';
import { SerializerFeature } from '../../../../../com/alibaba/fastjson/serializer/SerializerFeature';
import SerializeConfig from '../../../../../com/alibaba/fastjson/serializer/SerializeConfig';
import Type from '../../../../../java/lang/reflect/Type';
import Annotation from '../../../../../java/lang/annotation/Annotation';
import Class from '../../../../../java/lang/Class';
import { Feature } from '../../../../../com/alibaba/fastjson/parser/Feature';
import ParserConfig from '../../../../../com/alibaba/fastjson/parser/ParserConfig';
export default class Retrofit2ConverterFactory extends retrofit2.Converter.Factory {
    public static class: Class<Retrofit2ConverterFactory>;
    public constructor();
    public constructor(param0: FastJsonConfig);
    public setSerializerFeatures(param0: SerializerFeature[]): Retrofit2ConverterFactory;
    public requestBodyConverter(param0: Type, param1: Annotation[], param2: Annotation[], param3: retrofit2.Retrofit): retrofit2.Converter;
    public getFastJsonConfig(): FastJsonConfig;
    public setSerializeConfig(param0: SerializeConfig): Retrofit2ConverterFactory;
    public setParserFeatures(param0: Feature[]): Retrofit2ConverterFactory;
    public getSerializeConfig(): SerializeConfig;
    public setParserFeatureValues(param0: number): Retrofit2ConverterFactory;
    public responseBodyConverter(param0: Type, param1: Annotation[], param2: retrofit2.Retrofit): retrofit2.Converter;
    public setFastJsonConfig(param0: FastJsonConfig): Retrofit2ConverterFactory;
    public getSerializerFeatures(): SerializerFeature[];
    public getParserFeatureValues(): number;
    public getParserConfig(): ParserConfig;
    public setParserConfig(param0: ParserConfig): Retrofit2ConverterFactory;
    public getParserFeatures(): Feature[];
    public static create(param0: FastJsonConfig): Retrofit2ConverterFactory;
    public static create(): Retrofit2ConverterFactory;
}
