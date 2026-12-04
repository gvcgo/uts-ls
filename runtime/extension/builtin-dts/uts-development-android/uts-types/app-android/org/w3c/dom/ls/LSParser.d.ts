import DOMConfiguration from '../../../../org/w3c/dom/DOMConfiguration';
import Document from '../../../../org/w3c/dom/Document';
import Node from '../../../../org/w3c/dom/Node';
import LSInput from '../../../../org/w3c/dom/ls/LSInput';
import Class from '../../../../java/lang/Class';
import LSParserFilter from '../../../../org/w3c/dom/ls/LSParserFilter';
export default interface LSParser {
    static ACTION_INSERT_BEFORE: number;
    static ACTION_REPLACE_CHILDREN: number;
    static ACTION_APPEND_AS_CHILDREN: number;
    static ACTION_INSERT_AFTER: number;
    static ACTION_REPLACE: number;
    getFilter(): LSParserFilter;
    getAsync(): boolean;
    getDomConfig(): DOMConfiguration;
    abort(): void;
    parse(param0: LSInput): Document;
    getBusy(): boolean;
    setFilter(param0: LSParserFilter): void;
    parseWithContext(param0: LSInput, param1: Node, param2: number): Node;
    parseURI(param0: string): Document;
}
