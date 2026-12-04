import Element from '../../../../org/w3c/dom/Element';
import Node from '../../../../org/w3c/dom/Node';
import Class from '../../../../java/lang/Class';
export default interface LSParserFilter {
    static FILTER_REJECT: number;
    static FILTER_ACCEPT: number;
    static FILTER_INTERRUPT: number;
    static FILTER_SKIP: number;
    startElement(param0: Element): number;
    acceptNode(param0: Node): number;
    getWhatToShow(): number;
}
