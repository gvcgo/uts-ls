import Document from '../../../org/w3c/dom/Document';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import DocumentType from '../../../org/w3c/dom/DocumentType';
export default interface DOMImplementation {
    getFeature(param0: string, param1: string): Object;
    createDocumentType(param0: string, param1: string, param2: string): DocumentType;
    createDocument(param0: string, param1: string, param2: DocumentType): Document;
    hasFeature(param0: string, param1: string): boolean;
}
