import Templates from '../../../../javax/xml/transform/Templates';
import XMLFilter from '../../../../org/xml/sax/XMLFilter';
import TemplatesHandler from '../../../../javax/xml/transform/sax/TemplatesHandler';
import Class from '../../../../java/lang/Class';
import Source from '../../../../javax/xml/transform/Source';
import TransformerFactory from '../../../../javax/xml/transform/TransformerFactory';
import TransformerHandler from '../../../../javax/xml/transform/sax/TransformerHandler';
export default class SAXTransformerFactory extends TransformerFactory {
    public static class: Class<SAXTransformerFactory>;
    public static FEATURE: string;
    public static FEATURE_XMLFILTER: string;
    protected constructor();
    public newTransformerHandler(param0: Templates): TransformerHandler;
    public newXMLFilter(param0: Source): XMLFilter;
    public newTransformerHandler(): TransformerHandler;
    public newXMLFilter(param0: Templates): XMLFilter;
    public newTemplatesHandler(): TemplatesHandler;
    public newTransformerHandler(param0: Source): TransformerHandler;
}
