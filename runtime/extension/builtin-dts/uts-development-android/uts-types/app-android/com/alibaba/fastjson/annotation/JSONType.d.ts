import { SerializerFeature } from '../../../../com/alibaba/fastjson/serializer/SerializerFeature';
import Annotation from '../../../../java/lang/annotation/Annotation';
import Class from '../../../../java/lang/Class';
import { PropertyNamingStrategy } from '../../../../com/alibaba/fastjson/PropertyNamingStrategy';
import { Feature } from '../../../../com/alibaba/fastjson/parser/Feature';
export default interface JSONType extends Annotation {
    deserializer(): Class<any>;
    autoTypeCheckHandler(): Class<any>;
    seeAlso(): Class<any>[];
    serialzeFeatures(): SerializerFeature[];
    typeName(): string;
    parseFeatures(): Feature[];
    includes(): string[];
    asm(): boolean;
    mappingTo(): Class<any>;
    typeKey(): string;
    ignores(): string[];
    alphabetic(): boolean;
    builder(): Class<any>;
    serializeEnumAsJavaBean(): boolean;
    naming(): PropertyNamingStrategy;
    orders(): string[];
    serialzeFilters(): Class<any>[];
    serializer(): Class<any>;
}
