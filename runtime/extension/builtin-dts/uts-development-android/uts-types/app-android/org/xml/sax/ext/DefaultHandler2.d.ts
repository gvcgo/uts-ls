import DefaultHandler from '../../../../org/xml/sax/helpers/DefaultHandler';
import LexicalHandler from '../../../../org/xml/sax/ext/LexicalHandler';
import InputSource from '../../../../org/xml/sax/InputSource';
import DeclHandler from '../../../../org/xml/sax/ext/DeclHandler';
import EntityResolver2 from '../../../../org/xml/sax/ext/EntityResolver2';
import Class from '../../../../java/lang/Class';
export default class DefaultHandler2 extends DefaultHandler implements LexicalHandler, DeclHandler, EntityResolver2 {
    public static class: Class<DefaultHandler2>;
    public constructor();
    public endCDATA(): void;
    public externalEntityDecl(param0: string, param1: string, param2: string): void;
    public internalEntityDecl(param0: string, param1: string): void;
    public getExternalSubset(param0: string, param1: string): InputSource;
    public endDTD(): void;
    public comment(param0: string[], param1: number, param2: number): void;
    public elementDecl(param0: string, param1: string): void;
    public attributeDecl(param0: string, param1: string, param2: string, param3: string, param4: string): void;
    public resolveEntity(param0: string, param1: string, param2: string, param3: string): InputSource;
    public startCDATA(): void;
    public startEntity(param0: string): void;
    public resolveEntity(param0: string, param1: string): InputSource;
    public startDTD(param0: string, param1: string, param2: string): void;
    public endEntity(param0: string): void;
}
