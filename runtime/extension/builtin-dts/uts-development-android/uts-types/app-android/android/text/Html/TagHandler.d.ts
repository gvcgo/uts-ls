import XMLReader from '../../../org/xml/sax/XMLReader';
import Class from '../../../java/lang/Class';
import Editable from '../../../android/text/Editable';
export default interface TagHandler {
    handleTag(param0: boolean, param1: string, param2: Editable, param3: XMLReader): void;
}
